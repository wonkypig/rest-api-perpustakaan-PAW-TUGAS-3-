import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";

export function auth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) throw new AppError("Token tidak ada", 401);

  try {
    res.locals.user = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET!);
  } catch {
    throw new AppError("Token tidak valid atau kedaluwarsa", 401);
  }
  next();
}