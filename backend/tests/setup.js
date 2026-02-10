import dotenv from "dotenv";

// Load environment variables before tests run
dotenv.config({ path: "./.env" });

// Set test environment
process.env.NODE_ENV = "test";

// Ensure JWT_SECRET is set (fallback for tests if not in .env)
if (!process.env.JWT_SECRET) {
    process.env.JWT_SECRET = "test-jwt-secret-key-for-testing-only";
}
