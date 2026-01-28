import { createUserNote, deleteUserNote, getUserNotes, setUserNoteAsComplete, updateUserNote } from "../db/queries.js";
import { v4 as uuidv4 } from "uuid";

function parseNote(note) {
    return {
        id: note.id,
        title: note.title,
        content: note.content,
        status: note.status,
        created_at: note.created_at,
        due_date: note.due_date,
        author: {
            id: note.author.id,
            username: note.author.username,
        }
    }
};

async function getNotes(req, res) {
    try {
        const { id } = req.user;
        const { search } = req.query

        const notes = await getUserNotes(id, search);

        if (!notes.length) {
            return res.status(400).json({
                success: false,
                message: "No notes to show."
            });
        }

        return res.status(200).json({
            success: true,
            notes: notes.map(parseNote)
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function createNote(req, res) {
    try {
        const { note } = req.body;

        const addedNote = await createUserNote({ id: uuidv4(), ...note });

        if (!addedNote) {
            return res.status(400).json({
                success: false,
                message: "Couldn't create note."
            });
        }

        return res.status(200).json({
            success: true,
            note: parseNote(addedNote)
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function updateNote(req, res) {
    try {
        const { note } = req.body;
        const { id } = req.params;

        const updatedNote = await updateUserNote({ id, ...note });

        if (!updatedNote) {
            return res.status(400).json({
                success: false,
                message: "Couldn't update note."
            });
        }

        return res.status(200).json({
            success: true,
            note: parseNote(updatedNote)
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function setNoteAsDone(req, res) {
    try {
        const { id } = req.params;

        const note = await setUserNoteAsComplete(id);

        if (!note) {
            return res.status(400).json({
                success: false,
                message: "Couldn't update note status."
            });
        }

        return res.status(200).json({
            success: true,
            note: parseNote(note)
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function deleteNote(req, res) {
    try {
        const { id } = req.params;

        const note = await deleteUserNote(id);

        if (!note) {
            return res.status(400).json({
                success: false,
                message: "Couldn't delete note."
            });
        }

        return res.status(200).json({
            success: true,
            note: parseNote(note)
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export {
    getNotes,
    createNote,
    updateNote,
    setNoteAsDone,
    deleteNote
}