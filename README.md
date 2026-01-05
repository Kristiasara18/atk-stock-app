# Aplikasi Manajemen Stok ATK

## Deskripsi
Aplikasi web sederhana untuk mengelola stok Alat Tulis Kantor (ATK) dengan fitur CRUD
(Create, Read, Update, Delete). Backend disimulasikan menggunakan mock REST API
berbasis JavaScript Promise untuk menunjukkan pemahaman komunikasi asinkron frontend–backend.

## Teknologi
- Frontend: HTML, JavaScript, Tailwind CSS (CDN)
- Backend: Mock REST API (in-memory array + Promise)
- Arsitektur: Separation of frontend dan backend logic

## Cara Menjalankan
Karena aplikasi menggunakan ES Module, harus dijalankan melalui HTTP server.

### Opsi 1 (Disarankan)
- Buka project menggunakan VS Code
- Klik kanan `index.html` → Open with Live Server

### Opsi 2
```bash
python -m http.server
