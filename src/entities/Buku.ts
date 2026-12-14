import { EntitySchema } from "typeorm";

export interface Buku {
  id: number;
  judul: string;
  penulis: string;
  isbn: string;
  kategori: string;
}

export const BukuEntity = new EntitySchema<Buku>({
  name: "Buku",
  tableName: "buku",
  columns: {
    id: { type: "int", primary: true, generated: true },
    judul: { type: "varchar", length: 200 },
    penulis: { type: "varchar", length: 100 },
    isbn: { type: "varchar", length: 20, unique: true },
    kategori: { type: "varchar", length: 50 },
  },
});