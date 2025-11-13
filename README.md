# Express.js + JWT To-Do API

This project is a simple full-stack backend application with JWT authentication.

## Features
- **Login (JWT):**
  - `POST /api/auth/login` — Authenticate user and receive JWT token.
- **Protected To-Do API:**
  - `POST /api/todos` — Create a new todo (JWT required)
  - `GET /api/todos` — List all todos (JWT required)
  - `PATCH /api/todos/:id` — Update a todo (JWT required)
  - `DELETE /api/todos/:id` — Delete a todo (JWT required)
- **Protected Profile API:**
  - `GET /api/profile` — Get user profile (JWT required)
  - `PATCH /api/profile` — Update user profile (JWT required)
- **In-memory storage:** No database required

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Environment Variables
Buat file `.env` dan isi:
```
PORT=4000
JWT_SECRET=your_jwt_secret
```


### 3. Menjalankan Server

#### Mode Development (auto-restart saat ada perubahan)
```bash
npm run dev
```
Script ini menggunakan nodemon agar server otomatis restart jika ada perubahan kode.

#### Mode Produksi
```bash
npm start
```
Script ini menjalankan server secara normal tanpa auto-restart.

### 4. Test API
Gunakan Postman, curl, atau frontend Vue.js untuk mengakses endpoint.

#### Login
```
POST /api/auth/login
Body: { "email": "user@example.com", "password": "password123" }
```
Response: `{ "token": "<JWT_TOKEN>" }`

#### Protected Endpoints
Tambahkan header:
```
Authorization: Bearer <JWT_TOKEN>
```

## Frontend Integration
- Kirim request login ke `/api/auth/login`, simpan token di localStorage.
- Kirim token di header Authorization untuk endpoint lain.
- Proteksi route di frontend dengan memeriksa token.

## Catatan
- Semua data disimpan di memori, akan hilang jika server restart.

## License
MIT
