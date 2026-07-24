import express from "express";
import articleRoutes from "./routes/articleRoutes";

const app = express();

app.use(express.json());

app.use(articleRoutes);

export default app;
