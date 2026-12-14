import { EntitySchema } from "typeorm";

export interface User {
  id: number;
  nama: string;
  email: string;
  password: string;
}

export const UserEntity = new EntitySchema<User>({
  name: "User",
  tableName: "users",
  columns: {
    id: { type: "int", primary: true, generated: true },
    nama: { type: "varchar", length: 100 },
    email: { type: "varchar", length: 150, unique: true },
    password: { type: "varchar", length: 255 },
  },
});