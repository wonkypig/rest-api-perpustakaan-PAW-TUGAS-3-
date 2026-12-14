import { z } from "zod";

export const buatBukuSchema = z.object({
  judul: z.string().min(1).max(200),
  penulis: z.string().min(1).max(100),
  isbn: z.string().min(10).max(20),
  kategori: z.string().min(1).max(50),
});

export const ubahBukuSchema = buatBukuSchema.partial();