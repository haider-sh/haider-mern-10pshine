import { PrismaClient } from "../generated/index.js";
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from "dotenv";

dotenv.config("../.env");

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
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
            password: true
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
            password: true,
            email: true
        }
    });

    return user;
}

async function updateUserPassword(id, password) {
    const user = await prisma.user.update({
        data: {
            password,
        },
        where: {
            id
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

async function getUserNotes(user_id, search) {
    const where = {
        user_id,
        is_deleted: false
    };

    if (search) {
        where.OR = [
            {
                title: {
                    contains: search,
                    mode: "insensitive"
                }
            },
            {
                content: {
                    contains: search,
                    mode: "insensitive"
                }
            }
        ]
    }

    const notes = await prisma.note.findMany({
        where,
        include: {
            author: {
                select: {
                    id: true,
                    username: true
                }
            }
        },
        orderBy: {
            updated_at: "desc"
        }
    });

    return notes;
}

async function createUserNote(note) {
    const addedNote = await prisma.note.create({
        data: {
            ...note
        },
        include: {
            author: {
                select: {
                    id: true,
                    username: true
                }
            }
        }
    });

    return addedNote;
}

async function updateUserNote(note, user_id) {
    const updatedNote = await prisma.note.update({
        data: {
            ...note
        },
        where: {
            id: note.id,
            user_id
        },
        include: {
            author: {
                select: {
                    id: true,
                    username: true
                }
            }
        }
    });

    return updatedNote;
}

async function setUserNoteAsComplete(id, user_id) {
    const note = await prisma.note.update({
        data: {
            is_completed: true
        },
        where: {
            id,
            user_id
        },
        include: {
            author: {
                select: {
                    id: true,
                    username: true
                }
            }
        }
    });

    return note;
}

async function deleteUserNote(id, user_id) {
    const note = await prisma.note.update({
        data: {
            is_deleted: true
        },
        where: {
            id,
            user_id
        }
    });

    return note;
}

async function changeUserInfo(id, updatedUser) {

    const user = await prisma.user.update({
        data: {
            ...updatedUser
        },
        where: {
            id
        }
    });

    return user;
}

export {
    getUserById,
    getUserByUsername,
    createNewUser,
    updateUserPassword,
    getUserNotes,
    updateUserNote,
    createUserNote,
    deleteUserNote,
    setUserNoteAsComplete,
    changeUserInfo
}