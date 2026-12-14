import type { Request, Response } from "express";
import { AppDataSource } from "../config/data-source.js";
import { BukuEntity } from "../entities/Buku.js";
import { AppError } from "../utils/AppError.js";

const repo = () => AppDataSource.getRepository(BukuEntity);

function parseId(raw: string): number {
  const id = Number(raw);
  if (!Number.isInteger(id) || id < 1) throw new AppError("ID harus bilangan bulat positif", 400);
  return id;
}

export async function getAll(req: Request, res: Response) {
  const kategori = typeof req.query.kategori === "string" ? req.query.kategori : undefined;
  const search = typeof req.query.search === "string" ? req.query.search : undefined;

  const qb = repo().createQueryBuilder("buku");
  if (kategori) qb.andWhere("buku.kategori = :kategori", { kategori });
  if (search) qb.andWhere("(buku.judul ILIKE :q OR buku.penulis ILIKE :q)", { q: `%${search}%` });

  const data = await qb.orderBy("buku.id", "ASC").getMany();
  res.json({ success: true, total: data.length, data });
}

export async function getById(req: Request, res: Response) {
  const buku = await repo().findOneBy({ id: parseId(String(req.params.id)) });
  if (!buku) throw new AppError("Buku tidak ditemukan", 404);
  res.json({ success: true, data: buku });
}

export async function create(req: Request, res: Response) {
  const buku = await repo().save(req.body);
  res.status(201).json({ success: true, pesan: "Buku berhasil ditambahkan", data: buku });
}

export async function update(req: Request, res: Response) {
  const buku = await repo().findOneBy({ id: parseId(String(req.params.id)) });
  if (!buku) throw new AppError("Buku tidak ditemukan", 404);

  repo().merge(buku, req.body);
  const hasil = await repo().save(buku);
  res.json({ success: true, pesan: "Buku berhasil diubah", data: hasil });
}

export async function remove(req: Request, res: Response) {
  const buku = await repo().findOneBy({ id: parseId(String(req.params.id)) });
  if (!buku) throw new AppError("Buku tidak ditemukan", 404);

  await repo().remove(buku);
  res.json({ success: true, pesan: "Buku berhasil dihapus" });
}