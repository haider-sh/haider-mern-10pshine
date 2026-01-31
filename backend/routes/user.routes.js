import { Router } from "express";
import { login, register, resetPassword, sendResetPasswordEmail, validateUser } from "../controllers/user.controller.js";
import passport from "../config/auth.config.js";

const router = Router();

router.post("/signup", validateUser, register);
router.post("/login", login);
router.post("/sendEmail", sendResetPasswordEmail);
router.post("/resetPassword", passport.authenticate("jwt", { session: false }), resetPassword);

export default router;  