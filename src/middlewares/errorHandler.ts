import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";

export function notFound(req: Request, res: Response) {
  res.status(404).json({ success: false, pesan: `Route ${req.originalUrl} tidak ditemukan` });
}

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  let status = err instanceof AppError ? err.statusCode : 500;
  let pesan = err instanceof AppError ? err.message : "Terjadi kesalahan pada server";

  const pgCode = err?.driverError?.code ?? err?.code;
  if (pgCode === "23505") {
    status = 409;
    pesan = "Data sudah ada (nilai duplikat)";
  }
  if (status === 500) console.error(err);

  res.status(status).json({ success: false, pesan });
}