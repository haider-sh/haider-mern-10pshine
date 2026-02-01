import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import passport from "../config/auth.config.js";
import dotenv from "dotenv";
import { body, validationResult } from "express-validator";
import { changeUserInfo, createNewUser, getUserById, getUserByUsername, updateUserPassword, } from "../db/queries.js";
import { v4 as uuidv4 } from "uuid";
import { transporter } from "../config/gmail.config.js";

dotenv.config("../.env");

const lengthErr = "must be between 1 and 15 characters.";

const validateUser = [
    body("username").trim()
        .isLength({ min: 1, max: 15 }).withMessage(`User name ${lengthErr}`)
        .custom(async value => {
            const user = await getUserByUsername(value);
            if (user) {
                throw new Error("Username already taken.");
            }
        })
];

async function register(req, res, next) {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            console.log(errors.array());
            return res.status(400).json({
                success: false,
                message: errors.array().map(error => error.msg).join("\n"),
            });
        }

        console.log(req.body.username, req.body.password);
        let hashedPassword = await bcrypt.hash(req.body.password, 10);
        const id = uuidv4();

        const user = await createNewUser(id, req.body.username, hashedPassword);
        console.log(user);

        res.status(201).json({
            success: true,
            message: "User created."
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

async function login(req, res, next) {
    passport.authenticate("local", { session: false }, (err, user, info) => {
        if (err || !user) {
            console.log(err);
            console.log(user);
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials.'
            });
        }

        const secret = process.env.JWT_SECRET;
        const token = jwt.sign(
            { id: user.id, username: user.username },
            secret,
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            success: true,
            user: { id: user.id, email: user.email, username: user.username },
            token
        });
    })(req, res, next);
}

async function sendResetPasswordEmail(req, res) {
    try {
        const { username } = req.body;
        const user = await getUserByUsername(username);

        const secret = process.env.JWT_SECRET;
        const token = jwt.sign(
            { id: user.id, username: user.username },
            secret,
            { expiresIn: '1h' }
        );

        const link = `http://localhost:5173/resetPassword?token=${token}`
        const message = {
            from: "syedhaidershahid@gmail.com",
            to: user.email,
            subject: "Password Reset Link",
            // text: `Use this link to reset your password: ${link}`,
            html: `<p>Use this link to reset your password:</p><a href="${link}" target="_blank" style="color: #0066cc; text-decoration: none; font-weight: bold;">Click here to reset password</a><p>This link will expire in 1 hour.</p>`,
        };
        const info = await transporter.sendMail(message);
        console.log("Message sent: %s", info.messageId);

        return res.status(200).json({
            success: true,
            email: `${user.email.substring(0, 5)}*****@****.com`
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function resetPassword(req, res) {
    try {
        const { id } = req.user;
        const { newPassword } = req.body;
        const user = await getUserById(id);

        if (!user) {
            res.status(400).json({
                success: false,
                message: "The user could not be found."
            });
        }

        const hashed = await bcrypt.hash(newPassword, 10);
        await updateUserPassword(user.id, hashed);

        return res.status(200).json({
            success: true,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function updateAccountInfo(req, res) {
    try {
        let { username, email, currPassword, newPassword, confirmPassword } = req.body;
        let { id } = req.user;

        const user = await getUserById(id);

        if (currPassword && newPassword && confirmPassword) {
            let match = await bcrypt.compare(currPassword, user.password);
            if (!match) {
                return res.status(400).json({
                    success: false,
                    message: "Incorrect current password."
                });
            }

            if (newPassword !== confirmPassword) {
                return res.status(400).json({
                    success: false,
                    message: "Passwords do not match."
                });
            }

            newPassword = await bcrypt.hash(newPassword, 10);
        }

        let updatedUser = { username, email };
        if (newPassword) updatedUser.password = newPassword;

        const result = await changeUserInfo(id, updatedUser);
        if (!result) {
            return res.status(400).json({
                success: false,
                message: "Couldn't change account info."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Account info updated successfully.",
            user: { id: result.id, email: result.email, username: result.username }
        });
    } catch (e) {
        return res.status(500).json({
            success: false,
            message: e.message
        });
    }
}


export {
    validateUser,
    register,
    login,
    sendResetPasswordEmail,
    resetPassword,
    updateAccountInfo
}