import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import pino from "./logger.js";
import pinoHttp from "pino-http";
import UserRouter from "./routes/user.routes.js";
import NotesRouter from "./routes/note.routes.js";

dotenv.config({ path: "./.env" });

const app = express();

app.use(pinoHttp({
    logger: pino
}));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors());

app.use("/", UserRouter);
app.use("/notes", NotesRouter);

const PORT = process.env.PORT || 8080;

app.get("/", (req, res, next) => {
    res.send("Welcome to QuickNote's Backend!");
});

app.listen(PORT, () => {
    pino.info(`Server listening on ${PORT}.`);
});

app.use((err, req, res, next) => {
    console.error(err.stack); 

    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(statusCode).json({
        success: false,
        message: message,
    });
});

export default app;