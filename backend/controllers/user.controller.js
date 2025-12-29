import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import passport from "../config/auth.config.js";
import dotenv from "dotenv";
import { body, validationResult } from "express-validator";
import { createNewUser, getUserByUsername, } from "../db/queries.js";
import { v4 as uuidv4 } from "uuid";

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
        console.log(err);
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
            user: { id: user.id, name: user.name, profile_pic: user.profile_pic, username: user.username },
            token
        });
    })(req, res, next);
}

function logout(req, res) {
    req.logout(err => {
        if (err) {
            return next(err);
        }
        res.status(200).json({
            success: true,
            message: "User logged out"
        });
    });
}

export {
    validateUser,
    register,
    login,
    logout,
}