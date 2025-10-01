# ⚡ Quick Start Guide

Panduan cepat untuk mulai mengelola website perpustakaan pembelajaran Anda.

## 🎯 Langkah Cepat (5 Menit)

### 1️⃣ Download Website (1 menit)

**Pilih salah satu:**

**A. Download ZIP**
- Klik **⋮** (titik tiga) di pojok kanan atas
- Pilih "Download ZIP"
- Extract ke folder komputer Anda

**B. Push ke GitHub**
- Klik tombol **GitHub** di pojok kanan atas
- Push ke repository Anda
- Clone ke komputer

### 2️⃣ Install & Jalankan (2 menit)

Buka terminal/command prompt di folder project:

\`\`\`bash
npm install
npm run dev
\`\`\`

Buka browser: `http://localhost:3000`

### 3️⃣ Tambah Materi Pertama (2 menit)

**A. Siapkan file:**
1. Gambar cover (JPG/PNG) → simpan ke `public/images/cover-materi.jpg`
2. File PDF materi → simpan ke `public/files/materi.pdf`

**B. Buat file materi:**

Buat file: `content/struktur-atom/materi-pertama.mdx`

Copy-paste ini:

\`\`\`mdx
---
title: "Materi Pertama Saya"
description: "Ini adalah materi pertama yang saya buat untuk perpustakaan pembelajaran."
category: "struktur-atom"
publishedAt: "2025-01-10"
author: "Nurul Adinda Shalsabila"
coverImage: "/images/cover-materi.jpg"
downloadFiles:
  - title: "Download Materi Lengkap"
    description: "File PDF materi pembelajaran"
    url: "/files/materi.pdf"
    size: "2 MB"
    type: "PDF"
---

## Pengantar

Ini adalah materi pertama saya. Siswa dapat membaca pengantar singkat di sini, kemudian mendownload file lengkap di bawah.

## Poin Penting

- Poin pertama
- Poin kedua
- Poin ketiga

## Download Materi

Klik tombol download di bawah untuk mendapatkan materi lengkap.
\`\`\`

**C. Lihat hasilnya:**
- Refresh browser
- Materi baru muncul di homepage! ✅

## 📚 Selanjutnya?

### Tambah Lebih Banyak Materi

Ulangi langkah 3 untuk setiap materi baru:
1. Siapkan file (gambar + PDF)
2. Buat file MDX baru
3. Copy template dan sesuaikan
4. Simpan dan refresh

### Kategori yang Tersedia

- **Struktur Atom:** `content/struktur-atom/nama-file.mdx`
- **Sistem Periodik:** `content/sistem-periodik-unsur/nama-file.mdx`

### Edit Materi

1. Buka file MDX yang ingin diedit
2. Ubah yang perlu diubah
3. Simpan
4. Refresh browser

### Hapus Materi

1. Hapus file MDX dari folder `content/`
2. Hapus file terkait dari `public/` (opsional)
3. Refresh browser

## 🚀 Deploy ke Internet

Setelah puas dengan materi, deploy ke internet:

\`\`\`bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
\`\`\`

Atau push ke GitHub dan import di [vercel.com](https://vercel.com)

## 📖 Butuh Panduan Lengkap?

Baca file berikut untuk detail lebih lanjut:

- **`CARA-KELOLA-MATERI.md`** → Panduan lengkap mengelola materi
- **`README.md`** → Dokumentasi teknis
- **`PANDUAN-MENAMBAH-MATERI.md`** → Panduan detail format MDX

## ❓ Masalah?

### Materi tidak muncul?
- Cek file MDX ada di folder `content/kategori/`
- Cek frontmatter lengkap dan benar
- Hard refresh: Ctrl+F5

### Gambar tidak muncul?
- Cek file ada di `public/images/`
- Cek path benar: `/images/nama-file.jpg`

### File tidak bisa didownload?
- Cek file ada di `public/files/`
- Cek path benar: `/files/nama-file.pdf`

---

**Selamat mencoba! 🎉**

Anda sekarang bisa mengelola perpustakaan pembelajaran sendiri tanpa perlu coding!
