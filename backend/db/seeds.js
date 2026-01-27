import { PrismaClient } from "../generated/index.js";
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";

dotenv.config("../.env");

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({ adapter });

async function seedDatabase() {
    try {

        const hashedPassword1 = await bcrypt.hash("password123", 10);

        const user1 = await prisma.user.create({
            data: {
                id: uuidv4(),
                username: "john_doe",
                password: hashedPassword1,
                secret: ""
            }
        });

        await prisma.note.createMany({
            data: [
                {
                    id: uuidv4(),
                    user_id: "9a66caca-0a3b-4589-b850-39c5680b15ab",
                    title: "Grocery Shopping",
                    content: "Buy milk, eggs, bread, and vegetables for the week",
                    status: "PENDING",
                    complete_by: new Date("2025-01-15"),
                    is_deleted: false
                },
                {
                    id: uuidv4(),
                    user_id: "9a66caca-0a3b-4589-b850-39c5680b15ab",
                    title: "Finish Project Report",
                    content: "Complete the quarterly analysis report and submit to manager",
                    status: "COMPLETED",
                    complete_by: new Date("2025-01-10"),
                    is_deleted: false
                },
                {
                    id: uuidv4(),
                    user_id: "9a66caca-0a3b-4589-b850-39c5680b15ab",
                    title: "Doctor Appointment",
                    content: "Annual checkup at 3 PM - bring insurance card",
                    status: "OVERDUE",
                    complete_by: new Date("2025-01-05"),
                    is_deleted: false
                },
                {
                    id: uuidv4(),
                    user_id: "9a66caca-0a3b-4589-b850-39c5680b15ab",
                    title: "Learn React Hooks",
                    content: "Watch tutorial series on advanced React hooks patterns",
                    status: "PENDING",
                    complete_by: new Date("2025-01-20"),
                    is_deleted: false
                }
            ]
        });

        // Create notes for user2
        await prisma.note.createMany({
            data: [
                {
                    id: uuidv4(),
                    user_id: user1.id,
                    title: "Book Flight Tickets",
                    content: "Book round-trip tickets to New York for conference",
                    status: "PENDING",
                    complete_by: new Date("2025-01-18"),
                    is_deleted: false
                },
                {
                    id: uuidv4(),
                    user_id: user1.id,
                    title: "Prepare Presentation",
                    content: "Create slides for client meeting on product features",
                    status: "COMPLETED",
                    complete_by: new Date("2025-01-08"),
                    is_deleted: false
                },
                {
                    id: uuidv4(),
                    user_id: user1.id,
                    title: "Old Note to Delete",
                    content: "This note is marked as deleted",
                    status: "PENDING",
                    complete_by: new Date("2025-01-12"),
                    is_deleted: true
                }
            ]
        });

        console.log("Database seeded successfully!");
        console.log(`Created 1 user and 7 notes`);

    } catch (error) {
        console.error("Error seeding database:", error);
        throw error;
    } finally {
        await prisma.$disconnect();
    }
}

seedDatabase();