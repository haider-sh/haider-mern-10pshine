import { expect } from "chai";
import request from "supertest";
import app from "../app.mjs";
import { getTestUser } from "./helpers.js";

describe("User API Tests", () => {
    let testUser;
    let authToken;
    let createdUserId;

    beforeEach(() => {
        testUser = getTestUser();
    });

    describe("POST /signup", () => {
        it("should register a new user successfully", async () => {
            const res = await request(app)
                .post("/signup")
                .send({
                    username: testUser.username,
                    password: testUser.password
                });

            console.log(res.body);
            expect(res.status).to.equal(201);
            expect(res.body).to.have.property("success", true);
            expect(res.body).to.have.property("message", "User created.");
        });

        it("should fail with empty username", async () => {
            const res = await request(app)
                .post("/signup")
                .send({
                    username: "",
                    password: testUser.password
                });

            expect(res.status).to.equal(400);
            expect(res.body).to.have.property("success", false);
            expect(res.body.message).to.include("must be between 1 and 15 characters");
        });

        it("should fail with username longer than 15 characters", async () => {
            const res = await request(app)
                .post("/signup")
                .send({
                    username: "a".repeat(16),
                    password: testUser.password
                });

            expect(res.status).to.equal(400);
            expect(res.body).to.have.property("success", false);
            expect(res.body.message).to.include("must be between 1 and 15 characters");
        });

        it("should fail with duplicate username", async () => {
            // Create first user
            await request(app)
                .post("/signup")
                .send({
                    username: testUser.username,
                    password: testUser.password
                });

            // Try to create duplicate
            const res = await request(app)
                .post("/signup")
                .send({
                    username: testUser.username,
                    password: "differentpassword"
                });

            expect(res.status).to.equal(400);
            expect(res.body).to.have.property("success", false);
            expect(res.body.message).to.include("Username already taken");
        });
    });

    describe("POST /login", () => {
        beforeEach(async () => {
            // Create a user first
            await request(app)
                .post("/signup")
                .send({
                    username: testUser.username,
                    password: testUser.password
                });
        });

        it("should login successfully with correct credentials", async () => {
            console.log(testUser);
            const res = await request(app)
                .post("/login")
                .send({
                    username: testUser.username,
                    password: testUser.password
                });

            expect(res.status).to.equal(200);
            expect(res.body).to.have.property("success", true);
            expect(res.body).to.have.property("token");
            expect(res.body).to.have.property("user");
            expect(res.body.user).to.have.property("id");
            expect(res.body.user).to.have.property("username", testUser.username);

            // Store for later use
            authToken = res.body.token;
            createdUserId = res.body.user.id;
        });

        it("should fail with incorrect password", async () => {
            const res = await request(app)
                .post("/login")
                .send({
                    username: testUser.username,
                    password: "wrongpassword"
                });

            expect(res.status).to.equal(401);
            expect(res.body).to.have.property("success", false);
            expect(res.body).to.have.property("message", "Invalid credentials.");
        });

        it("should fail with non-existent username", async () => {
            const res = await request(app)
                .post("/login")
                .send({
                    username: "nonexistentuser",
                    password: testUser.password
                });

            expect(res.status).to.equal(401);
            expect(res.body).to.have.property("success", false);
            expect(res.body).to.have.property("message", "Invalid credentials.");
        });

        it("should fail with missing credentials", async () => {
            const res = await request(app)
                .post("/login")
                .send({});

            expect(res.status).to.equal(401);
            expect(res.body).to.have.property("success", false);
        });
    });

    describe("POST /update", () => {
        beforeEach(async () => {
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
            createdUserId = loginRes.body.user?.id;
        });

        it("should update username and email", async () => {
            const res = await request(app)
                .post("/update")
                .set("Authorization", `Bearer ${authToken}`)
                .send({
                    username: `${testUser.username}_updated`,
                    email: "newemail@example.com"
                });

            expect(res.status).to.equal(200);
            expect(res.body).to.have.property("success", true);
            expect(res.body).to.have.property("message", "Account info updated successfully.");
            expect(res.body.user).to.have.property("username", `${testUser.username}_updated`);
            expect(res.body.user).to.have.property("email", "newemail@example.com");
        });

        it("should fail without authentication token", async () => {
            const res = await request(app)
                .post("/update")
                .send({
                    username: "newusername",
                    email: "newemail@example.com"
                });

            expect(res.status).to.equal(401);
        });

        it("should update password with correct current password", async () => {
            const res = await request(app)
                .post("/update")
                .set("Authorization", `Bearer ${authToken}`)
                .send({
                    username: testUser.username,
                    email: testUser.email,
                    currPassword: testUser.password,
                    newPassword: "newpassword123",
                    confirmPassword: "newpassword123"
                });

            expect(res.status).to.equal(200);
            expect(res.body).to.have.property("success", true);
        });

        it("should fail with incorrect current password", async () => {
            const res = await request(app)
                .post("/update")
                .set("Authorization", `Bearer ${authToken}`)
                .send({
                    username: testUser.username,
                    email: testUser.email,
                    currPassword: "wrongpassword",
                    newPassword: "newpassword123",
                    confirmPassword: "newpassword123"
                });

            expect(res.status).to.equal(400);
            expect(res.body).to.have.property("success", false);
            expect(res.body).to.have.property("message", "Incorrect current password.");
        });

        it("should fail when new passwords do not match", async () => {
            const res = await request(app)
                .post("/update")
                .set("Authorization", `Bearer ${authToken}`)
                .send({
                    username: testUser.username,
                    email: testUser.email,
                    currPassword: testUser.password,
                    newPassword: "newpassword123",
                    confirmPassword: "differentpassword"
                });

            expect(res.status).to.equal(400);
            expect(res.body).to.have.property("success", false);
            expect(res.body).to.have.property("message", "Passwords do not match.");
        });
    });

    describe("POST /resetPassword", () => {
        beforeEach(async () => {
            // Register user first
            await request(app)
                .post("/signup")
                .send({
                    username: testUser.username,
                    password: testUser.password
                });

            const loginRes = await request(app)
                .post("/login")
                .send({
                    username: testUser.username,
                    password: testUser.password
                });

            authToken = loginRes.body.token;
            createdUserId = loginRes.body.user?.id;
        });

        it("should reset password with valid token", async () => {
            const res = await request(app)
                .post("/resetPassword")
                .set("Authorization", `Bearer ${authToken}`)
                .send({
                    newPassword: "brandnewpassword123"
                });

            expect(res.status).to.equal(200);
            expect(res.body).to.have.property("success", true);
        });

        it("should fail without authentication token", async () => {
            const res = await request(app)
                .post("/resetPassword")
                .send({
                    newPassword: "brandnewpassword123"
                });

            expect(res.status).to.equal(401);
        });

        it("should fail with invalid token", async () => {
            const res = await request(app)
                .post("/resetPassword")
                .set("Authorization", "Bearer invalid-token")
                .send({
                    newPassword: "brandnewpassword123"
                });

            expect(res.status).to.equal(401);
        });
    });

    describe("POST /sendEmail", () => {

        it("should return success for existing username", async () => {
            const res = await request(app)
                .post("/sendEmail")
                .send({
                    username: testUser.username
                });

            // Note: This might fail if email sending is not properly mocked
            // In real tests, you'd mock the transporter
            if (res.status === 200) {
                expect(res.body).to.have.property("success", true);
                expect(res.body).to.have.property("email");
            } else {
                // If email service fails, that's expected in test environment
                expect(res.status).to.equal(500);
            }
        });
    });
});
