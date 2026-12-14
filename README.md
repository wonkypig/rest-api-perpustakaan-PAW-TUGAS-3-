# API Perpustakaan (Sistem Manajemen Data Buku)

REST API with Node.js, Express 5, TypeScript, PostgreSQL, TypeORM, Zod, bcryptjs and JWT.

## Setup

1. Create a PostgreSQL database named `managebook_db`.
2. Create `.env`:
   ```
   PORT=4000
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASS=your_password
   DB_NAME=managebook_db
   JWT_SECRET=a_long_random_string
   JWT_EXPIRES=1d
   ```
3. Run:
   ```
   npm install
   npm run dev
   ```
   Tables `buku` and `users` are created automatically by TypeORM.

## Authentication

Book endpoints need the header `Authorization: Bearer <token>`.
Get the token from `POST /api/auth/login`.

## Endpoints

| Method | URL | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | No | Register a user |
| POST | /api/auth/login | No | Log in and get a JWT |
| GET | /api/buku | Yes | List books (`?kategori=` and `?search=`) |
| GET | /api/buku/:id | Yes | Get one book |
| POST | /api/buku | Yes | Create a book |
| PUT | /api/buku/:id | Yes | Update a book (partial) |
| DELETE | /api/buku/:id | Yes | Delete a book |

## Request bodies

Register:
```json
{ "nama": "Budi", "email": "budi@mail.com", "password": "123456" }
```
Login:
```json
{ "email": "budi@mail.com", "password": "123456" }
```
Create book:
```json
{ "judul": "Algoritma", "penulis": "Budi Santoso", "isbn": "978-602-0001-03", "kategori": "Komputer" }
```
Update book (any of the fields):
```json
{ "kategori": "Teknologi" }
```

## Example responses

Login (200):
```json
{ "success": true, "pesan": "Login berhasil", "token": "eyJ..." }
```
Create book (201):
```json
{ "success": true, "pesan": "Buku berhasil ditambahkan",
  "data": { "id": 1, "judul": "Algoritma", "penulis": "Budi Santoso", "isbn": "978-602-0001-03", "kategori": "Komputer" } }
```
Validation error (400):
```json
{ "success": false, "pesan": "Validasi gagal", "errors": [ { "field": "nama", "pesan": "..." } ] }
```

## Status codes

| Code | Meaning |
|---|---|
| 200 | Success |
| 201 | Created |
| 400 | Validation failed or invalid ID |
| 401 | Missing, invalid or expired token, or wrong login |
| 404 | Book or route not found |
| 409 | Duplicate email or ISBN |
| 500 | Server error |

## Security

- Passwords are hashed with bcryptjs.
- JWT for authentication.
- Input validated with Zod.
- Parameterized queries (TypeORM) protect against SQL Injection.
- CORS enabled.
- Central error handler.