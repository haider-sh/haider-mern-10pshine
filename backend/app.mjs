import express from "express";
import dotenv from "dotenv";
import pino from "pino-http";
import cors from "cors";
import UserRouter from "./routes/user.routes.js";
// import NotesRouter from "./routes/notes.routes.js";

dotenv.config({ path: "./.env" });

const app = express();

// app.use(pino(
//     {
//         level: 'info',
//         name: 'QuickNote',
//         serializers: {
//             err: pino.stdSerializers.err
//         },
//         transport: {
//             target: 'pino-pretty',
//             options: {
//                 colorize: true,
//                 translateTime: 'SYS:yyyy-mm-dd HH:MM:ss'
//             }
//         }
//     }));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors());

app.use("/", UserRouter);
// app.use("/notes", NotesRouter);

const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
    req.log.info("Home route visited!");
    res.send("Welcome to QuickNote's Backend!");
});

app.listen(PORT, () => {
    console.log("Server listening on 8080.");
});

export default app;