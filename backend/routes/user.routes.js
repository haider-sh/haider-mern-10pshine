import { Router } from "express";
import { login, logout, register, validateUser } from "../controllers/user.controller.js";

const router = Router();

router.post("/signup", validateUser, register);
router.post("/login", login);

router.get("/logout", logout);

export default router;  