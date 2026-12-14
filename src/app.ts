import express from "express";
import cors from "cors";
import { logger } from "./middlewares/logger.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";
import bukuRoutes from "./routes/bukuRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.get("/", (_req, res) => {
  res.json({ pesan: "API Perpustakaan berjalan" });
});
app.use("/api/auth", authRoutes);
app.use("/api/buku", bukuRoutes);

app.use(notFound);
app.use(errorHandler); 

export default app;