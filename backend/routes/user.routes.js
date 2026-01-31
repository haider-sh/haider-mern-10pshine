import { Router } from "express";
import { login, register, validateUser } from "../controllers/user.controller.js";

const router = Router();

router.post("/signup", validateUser, register);
router.post("/login", login);

export default router;  