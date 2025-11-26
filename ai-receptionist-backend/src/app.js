import express from "express";
import cors from "cors";
import leadRoutes from "./routes/leadRoutes.js";
import { notFound, errorHandler } from "./utils/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "5mb" }));

app.get("/", (req, res) => res.json({ ok: true, service: "ai-receptionist-backend" }));
app.use("/api/leads", leadRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
