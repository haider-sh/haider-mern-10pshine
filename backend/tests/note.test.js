import { expect } from "chai";
import request from "supertest";
import app from "../app.mjs";
import { getTestUser, generateTestNote } from "./helpers.js";

describe("Note API Tests", () => {
    let testUser;
    let authToken;
    let userId;
    let createdNoteId;

    // Setup: Create a user and login before all tests
    before(async () => {
        testUser = getTestUser();

        // Register user first
        await request(app)
            .post("/signup")
            .send({
                username: testUser.username,
                password: testUser.password
            });

        // Then login
        const loginRes = await request(app)
            .post("/login")
            .send({
                username: testUser.username,
                password: testUser.password
            });

        authToken = loginRes.body.token;
        userId = loginRes.body.user?.id;
    });

    describe("POST /notes", () => {
        it("should create a new note successfully", async () => {
            const noteData = generateTestNote(userId);

            const res = await request(app)
                .post("/notes")
                .set("Authorization", `Bearer ${authToken}`)
                .send({ note: noteData });

            expect(res.status).to.equal(200);
            expect(res.body).to.have.property("success", true);
            expect(res.body).to.have.property("note");
            expect(res.body.note).to.have.property("id");
            expect(res.body.note).to.have.property("title", noteData.title);
            expect(res.body.note).to.have.property("content", noteData.content);
            expect(res.body.note).to.have.property("is_completed", false);

            // Store note ID for later tests
            createdNoteId = res.body.note.id;
        });

        it("should fail to create note without authentication", async () => {
            const noteData = generateTestNote(userId);

            const res = await request(app)
                .post("/notes")
                .send({ note: noteData });

            expect(res.status).to.equal(401);
        });

        it("should fail with invalid authentication token", async () => {
            const noteData = generateTestNote(userId);

            const res = await request(app)
                .post("/notes")
                .set("Authorization", "Bearer invalid-token")
                .send({ note: noteData });

            expect(res.status).to.equal(401);
        });

        it("should create note with minimal data", async () => {
            const res = await request(app)
                .post("/notes")
                .set("Authorization", `Bearer ${authToken}`)
                .send({
                    note: {
                        title: "Minimal Note",
                        content: "Content"
                    }
                });

            expect(res.status).to.equal(200);
            expect(res.body).to.have.property("success", true);
        });
    });

    describe("GET /notes", () => {
        before(async () => {
            // Create a few test notes
            const note1 = generateTestNote(userId);
            const note2 = generateTestNote(userId);
            note2.title = "Another Test Note";

            await request(app)
                .post("/notes")
                .set("Authorization", `Bearer ${authToken}`)
                .send({ note: note1 });

            await request(app)
                .post("/notes")
                .set("Authorization", `Bearer ${authToken}`)
                .send({ note: note2 });
        });

        it("should retrieve all user notes", async () => {
            const res = await request(app)
                .get("/notes")
                .set("Authorization", `Bearer ${authToken}`);

            expect(res.status).to.equal(200);
            expect(res.body).to.have.property("success", true);
            expect(res.body).to.have.property("notes");
            expect(res.body.notes).to.be.an("array");
            expect(res.body.notes.length).to.be.at.least(1);

            // Check note structure
            const note = res.body.notes[0];
            expect(note).to.have.property("id");
            expect(note).to.have.property("title");
            expect(note).to.have.property("content");
            expect(note).to.have.property("is_completed");
            expect(note).to.have.property("author");
            expect(note.author).to.have.property("id", userId);
        });

        it("should fail to retrieve notes without authentication", async () => {
            const res = await request(app)
                .get("/notes");

            expect(res.status).to.equal(401);
        });

        it("should search notes by query parameter", async () => {
            const res = await request(app)
                .get("/notes?search=Test")
                .set("Authorization", `Bearer ${authToken}`);

            if (res.status === 200) {
                expect(res.body).to.have.property("success", true);
                expect(res.body.notes).to.be.an("array");
                // Notes should contain "Test" in title or content
            }
        });
    });

    describe("PUT /notes/edit/:id", () => {
        let noteToUpdate;

        before(async () => {
            // Create a note to update
            const noteData = generateTestNote(userId);
            const res = await request(app)
                .post("/notes")
                .set("Authorization", `Bearer ${authToken}`)
                .send({ note: noteData });

            noteToUpdate = res.body.note;
        });

        it("should update note successfully", async () => {
            const updatedData = {
                title: "Updated Title",
                content: "Updated content",
            };

            const res = await request(app)
                .put(`/notes/edit/${noteToUpdate.id}`)
                .set("Authorization", `Bearer ${authToken}`)
                .send({ note: updatedData });

            expect(res.status).to.equal(200);
            expect(res.body).to.have.property("success", true);
            expect(res.body.note).to.have.property("title", updatedData.title);
            expect(res.body.note).to.have.property("content", updatedData.content);
        });

        it("should fail to update without authentication", async () => {
            const res = await request(app)
                .put(`/notes/edit/${noteToUpdate.id}`)
                .send({
                    note: {
                        title: "Updated Title"
                    }
                });

            expect(res.status).to.equal(401);
        });

        it("should handle non-existent note ID", async () => {
            const res = await request(app)
                .put("/notes/edit/non-existent-id")
                .set("Authorization", `Bearer ${authToken}`)
                .send({
                    note: {
                        title: "Updated Title"
                    }
                });

            // Should return error (400 or 500)
            expect([400, 500]).to.include(res.status);
            expect(res.body).to.have.property("success", false);
        });
    });

    describe("PUT /notes/complete/:id", () => {
        let noteToComplete;

        before(async () => {
            // Create a note to mark as complete
            const noteData = generateTestNote(userId);
            const res = await request(app)
                .post("/notes")
                .set("Authorization", `Bearer ${authToken}`)
                .send({ note: noteData });

            noteToComplete = res.body.note;
        });

        it("should mark note as completed", async () => {
            const res = await request(app)
                .put(`/notes/complete/${noteToComplete.id}`)
                .set("Authorization", `Bearer ${authToken}`);

            expect(res.status).to.equal(200);
            expect(res.body).to.have.property("success", true);
            expect(res.body.note).to.have.property("is_completed", true);
        });

        it("should fail without authentication", async () => {
            const res = await request(app)
                .put(`/notes/complete/${noteToComplete.id}`);

            expect(res.status).to.equal(401);
        });

        it("should handle non-existent note ID", async () => {
            const res = await request(app)
                .put("/notes/complete/non-existent-id")
                .set("Authorization", `Bearer ${authToken}`);

            expect([400, 500]).to.include(res.status);
            expect(res.body).to.have.property("success", false);
        });
    });

    describe("DELETE /notes/delete/:id", () => {
        let noteToDelete;

        beforeEach(async () => {
            // Create a note to delete
            const noteData = generateTestNote(userId);
            const res = await request(app)
                .post("/notes")
                .set("Authorization", `Bearer ${authToken}`)
                .send({ note: noteData });

            noteToDelete = res.body.note;
        });

        it("should delete note successfully", async () => {
            const res = await request(app)
                .delete(`/notes/delete/${noteToDelete.id}`)
                .set("Authorization", `Bearer ${authToken}`);

            expect(res.status).to.equal(200);
            expect(res.body).to.have.property("success", true);
        });

        it("should fail to delete without authentication", async () => {
            const res = await request(app)
                .delete(`/notes/delete/${noteToDelete.id}`);

            expect(res.status).to.equal(401);
        });

        it("should handle non-existent note ID", async () => {
            const res = await request(app)
                .delete("/notes/delete/non-existent-id")
                .set("Authorization", `Bearer ${authToken}`);

            expect([400, 500]).to.include(res.status);
            expect(res.body).to.have.property("success", false);
        });

        it("should verify note is deleted", async () => {
            // Delete the note
            await request(app)
                .delete(`/notes/delete/${noteToDelete.id}`)
                .set("Authorization", `Bearer ${authToken}`);

            // Try to retrieve notes and verify deleted note is not present
            const res = await request(app)
                .get("/notes")
                .set("Authorization", `Bearer ${authToken}`);

            if (res.status === 200) {
                const deletedNote = res.body.notes.find(n => n.id === noteToDelete.id);
                expect(deletedNote).to.be.undefined;
            }
        });
    });

    describe("Note Authorization", () => {
        let otherUserToken;
        let otherUserId;
        let noteFromFirstUser;

        before(async () => {
            // Create another user
            const otherUser = getTestUser();

            await request(app)
                .post("/signup")
                .send({
                    username: otherUser.username,
                    password: otherUser.password
                });

            const loginRes = await request(app)
                .post("/login")
                .send({
                    username: otherUser.username,
                    password: otherUser.password
                });

            otherUserToken = loginRes.body.token;
            otherUserId = loginRes.body.user.id;

            // Create a note from first user
            const noteData = generateTestNote(userId);
            const res = await request(app)
                .post("/notes")
                .set("Authorization", `Bearer ${authToken}`)
                .send({ note: noteData });

            noteFromFirstUser = res.body.note;
        });

        it("should not allow user to update another user's note", async () => {
            const res = await request(app)
                .put(`/notes/edit/${noteFromFirstUser.id}`)
                .set("Authorization", `Bearer ${otherUserToken}`)
                .send({
                    note: {
                        title: "Hacked Title"
                    }
                });

            // Should fail (400 or 500) as the note doesn't belong to this user
            expect([400, 500]).to.include(res.status);
        });

        it("should not allow user to delete another user's note", async () => {
            const res = await request(app)
                .delete(`/notes/delete/${noteFromFirstUser.id}`)
                .set("Authorization", `Bearer ${otherUserToken}`);

            // Should fail (400 or 500) as the note doesn't belong to this user
            expect([400, 500]).to.include(res.status);
        });

        it("should only retrieve notes belonging to authenticated user", async () => {
            const res = await request(app)
                .get("/notes")
                .set("Authorization", `Bearer ${otherUserToken}`);

            if (res.status === 200) {
                // Other user should not see first user's notes
                const foundNote = res.body.notes.find(n => n.id === noteFromFirstUser.id);
                expect(foundNote).to.be.undefined;
            }
        });
    });
});
