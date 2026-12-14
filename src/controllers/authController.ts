import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/data-source.js";
import { UserEntity } from "../entities/User.js";
import { AppError } from "../utils/AppError.js";

const userRepo = () => AppDataSource.getRepository(UserEntity);

export async function register(req: Request, res: Response) {
  const { nama, email, password } = req.body;

  const ada = await userRepo().findOneBy({ email });
  if (ada) throw new AppError("Email sudah terdaftar", 409);

  const hash = await bcrypt.hash(password, 10);
  const user = await userRepo().save({ nama, email, password: hash });

  res.status(201).json({
    success: true,
    pesan: "Registrasi berhasil",
    data: { id: user.id, nama: user.nama, email: user.email },
  });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;

  const user = await userRepo().findOneBy({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new AppError("Email atau password salah", 401);
  }

  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET!, {
    expiresIn: (process.env.JWT_EXPIRES ?? "1d") as jwt.SignOptions["expiresIn"],
  });

  res.json({ success: true, pesan: "Login berhasil", token });
}