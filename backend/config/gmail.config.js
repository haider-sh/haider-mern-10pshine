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

async function sendTestEmail() {
    // Generate a test account
    const testAccount = await nodemailer.createTestAccount();

    console.log("Test account created:");
    console.log("  User: %s", testAccount.user);
    console.log("  Pass: %s", testAccount.pass);

    // Create a transporter
    const transporter = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: {
            user: testAccount.user,
            pass: testAccount.pass,
        },
    });

    // Send a test message
    const info = await transporter.sendMail({
        from: `"Test App" <${testAccount.user}>`,
        to: "recipient@example.com",
        subject: "Password Reset Link",
        // text: `Use this link to reset your password: https://google.com`,
        html: `<p>Use this link to reset your password:</p><a href="https://google.com" target="_blank" style="color: #0066cc; text-decoration: none; font-weight: bold;">Click here to reset password</a><p>This link will expire in 1 hour.</p>`,
    });

    console.log("Message sent: %s", info.messageId);
    console.log("Preview: %s", nodemailer.getTestMessageUrl(info));
}

sendTestEmail().catch(console.error);