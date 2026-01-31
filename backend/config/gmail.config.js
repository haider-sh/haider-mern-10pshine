import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config("../.env");

export const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GOOGLE_MAIL,
        pass: process.env.GOOGLE_APP_PASSWORD
    },
});