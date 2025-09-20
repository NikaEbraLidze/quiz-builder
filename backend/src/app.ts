import express from "express";
import cors from "cors";
import quizRoutes from "./routes/quiz.routes.js";

const app = express();
app.set("trust proxy", true);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", quizRoutes);

export default app;
