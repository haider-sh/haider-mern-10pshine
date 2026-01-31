import { Router } from "express";
import { createNote, getNotes, updateNote, deleteNote, setNoteAsDone } from "../controllers/note.controller.js";
import passport from "../config/auth.config.js";

const router = Router();

router.post("/", passport.authenticate("jwt", { session: false }), createNote);

router.put("/edit/:id", passport.authenticate("jwt", { session: false }), updateNote);
router.put("/complete/:id", passport.authenticate("jwt", { session: false }), setNoteAsDone);

router.delete("/delete/:id", passport.authenticate("jwt", { session: false }), deleteNote);

router.get("/", passport.authenticate("jwt", { session: false }), getNotes);

export default router;  