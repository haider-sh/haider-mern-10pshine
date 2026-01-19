import { PrismaClient } from "../generated/index.js";
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from "dotenv";

dotenv.config("../.env");

const adapter = new PrismaPg({
    connectionString: process.env.CLOUD_DATABASE_URL
});

const prisma = new PrismaClient({ adapter });

async function getUserById(id) {
    const user = await prisma.user.findFirst({
        where: {
            id: id
        },
        select: {
            id: true,
            username: true,
        }
    });

    return user;
}

async function getUserByUsername(username) {
    const user = await prisma.user.findFirst({
        where: {
            username: username
        },
        select: {
            id: true,
            username: true,
            password: true
        }
    });

    return user;
}

async function createNewUser(id, username, password) {
    const user = await prisma.user.create({
        data: {
            id: id,
            username: username,
            password: password,
        }
    });

    return user;
}

export {
    getUserById,
    getUserByUsername,
    createNewUser
}