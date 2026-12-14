import type { NextFunction, Request, Response } from "express";
import type { ZodType } from "zod";

export const validate = (schema: ZodType) => (req: Request, res: Response, next: NextFunction) => {
  const hasil = schema.safeParse(req.body);
  if (!hasil.success) {
    res.status(400).json({
      success: false,
      pesan: "Validasi gagal",
      errors: hasil.error.issues.map((i) => ({ field: i.path.join("."), pesan: i.message })),
    });
    return;
  }
  req.body = hasil.data;
  next();
};