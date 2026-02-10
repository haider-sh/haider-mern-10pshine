import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";

export function generateTestToken(userId, username) {
    const secret = process.env.JWT_SECRET;
    return jwt.sign(
        { id: userId, username: username },
        secret,
        { expiresIn: "7d" }
    );
}

export async function hashPassword(password) {
    return await bcrypt.hash(password, 10);
}

export function getTestUser() {
    return {
        id: uuidv4(),
        username: `user_test_${Math.random() * 1000}`.substring(0, 14),
        password: "testpassword123",
        email: `test_${Date.now()}@example.com`
    } ;
}

export function generateTestNote(userId) {
    return {
        title: `Test Note ${Date.now()}`,
        content: "This is a test note content",
        complete_by: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
        user_id: userId
    };
}

export function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
