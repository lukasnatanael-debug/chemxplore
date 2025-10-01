# 📚 Cara Mengelola Materi Pembelajaran

Panduan lengkap untuk menambah, mengedit, dan menghapus materi pembelajaran di website Anda sendiri.

## 🚀 Langkah 1: Download & Jalankan Website

### Opsi A: Download ZIP
1. Klik tombol **titik tiga (⋮)** di pojok kanan atas
2. Pilih **"Download ZIP"**
3. Extract file ZIP ke komputer Anda
4. Buka folder hasil extract di terminal/command prompt
5. Jalankan perintah:
   \`\`\`bash
   npm install
   npm run dev
   \`\`\`
6. Buka browser ke `http://localhost:3000`

### Opsi B: Push ke GitHub & Clone
1. Klik tombol **GitHub** di pojok kanan atas
2. Push code ke repository GitHub Anda
3. Clone repository ke komputer:
   \`\`\`bash
   git clone https://github.com/username/repo-name.git
   cd repo-name
   npm install
   npm run dev
   \`\`\`

## 📁 Struktur Folder yang Penting

\`\`\`
perpustakaan-kimia/
├── content/                          # 📝 Folder materi pembelajaran
│   ├── struktur-atom/               # Kategori: Struktur Atom
│   │   └── nama-materi.mdx         # File materi (format MDX)
│   └── sistem-periodik-unsur/      # Kategori: Sistem Periodik Unsur
│       └── nama-materi.mdx
│
├── public/                          # 📦 Folder file publik
│   ├── images/                     # Gambar cover materi
│   │   └── cover-materi.jpg
│   └── files/                      # File download (PDF, DOCX, dll)
│       └── materi-lengkap.pdf
\`\`\`

## ➕ Cara Menambah Materi Baru

### Langkah 1: Siapkan File Anda

1. **Gambar Cover** (JPG/PNG)
   - Simpan di folder: `public/images/`
   - Contoh: `public/images/atom-bohr.jpg`
   - Ukuran rekomendasi: 1200x630 px

2. **File Materi Download** (PDF/DOCX/PPT - opsional)
   - Simpan di folder: `public/files/`
   - Contoh: `public/files/materi-atom-lengkap.pdf`

### Langkah 2: Buat File MDX

Buat file baru di folder kategori yang sesuai:
- Struktur Atom: `content/struktur-atom/nama-file.mdx`
- Sistem Periodik: `content/sistem-periodik-unsur/nama-file.mdx`

**Nama file** harus:
- Huruf kecil semua
- Gunakan tanda hubung (-) untuk spasi
- Contoh: `model-atom-bohr.mdx`

### Langkah 3: Isi Konten MDX

Copy template ini dan sesuaikan:

\`\`\`mdx
---
title: "Judul Materi Anda"
description: "Deskripsi singkat materi ini (1-2 kalimat). Jelaskan apa yang akan dipelajari."
category: "struktur-atom"
publishedAt: "2025-01-10"
author: "Nurul Adinda Shalsabila"
coverImage: "/images/nama-gambar-cover.jpg"
downloadFiles:
  - title: "Materi Lengkap PDF"
    description: "Dokumen lengkap materi pembelajaran"
    url: "/files/materi-lengkap.pdf"
    size: "2.5 MB"
    type: "PDF"
  - title: "Slide Presentasi"
    description: "Slide PowerPoint untuk presentasi"
    url: "/files/slide-presentasi.pptx"
    size: "1.8 MB"
    type: "PPTX"
---

## Pengantar

Tulis pengantar singkat tentang materi ini. Jelaskan mengapa materi ini penting dan apa yang akan dipelajari.

## Poin-Poin Penting

- Poin pertama yang penting
- Poin kedua yang perlu diketahui
- Poin ketiga sebagai ringkasan

## Cara Menggunakan Materi

1. Download file materi di bawah
2. Baca dengan seksama
3. Kerjakan latihan yang tersedia

> **Catatan:** Pastikan Anda sudah memahami materi sebelumnya sebelum mempelajari materi ini.

## Download Materi

Klik tombol download di bawah untuk mendapatkan materi lengkap yang bisa dibaca secara offline.
\`\`\`

### Contoh Lengkap

**File:** `content/struktur-atom/model-atom-bohr.mdx`

\`\`\`mdx
---
title: "Model Atom Bohr"
description: "Pelajari tentang model atom Bohr yang menjelaskan struktur atom dengan orbit elektron yang terdefinisi."
category: "struktur-atom"
publishedAt: "2025-01-10"
author: "Nurul Adinda Shalsabila"
coverImage: "/images/atom-bohr.jpg"
downloadFiles:
  - title: "Materi Model Atom Bohr"
    description: "Penjelasan lengkap tentang model atom Bohr dengan ilustrasi"
    url: "/files/model-atom-bohr.pdf"
    size: "3.2 MB"
    type: "PDF"
---

## Pengantar Model Atom Bohr

Model atom Bohr dikembangkan oleh Niels Bohr pada tahun 1913. Model ini menjelaskan bahwa elektron bergerak mengelilingi inti atom pada orbit-orbit tertentu dengan tingkat energi yang tetap.

## Postulat Bohr

1. Elektron bergerak pada lintasan tertentu tanpa memancarkan energi
2. Elektron dapat berpindah lintasan dengan menyerap atau memancarkan energi
3. Momentum sudut elektron adalah kelipatan dari h/2π

## Download Materi

Silakan download materi lengkap di bawah untuk mempelajari lebih detail tentang model atom Bohr.
\`\`\`

## ✏️ Cara Mengedit Materi

1. Buka file MDX yang ingin diedit di folder `content/`
2. Edit bagian yang ingin diubah:
   - **Frontmatter** (bagian antara `---`): metadata materi
   - **Konten** (setelah `---`): isi materi
3. Simpan file
4. Refresh browser, perubahan akan muncul otomatis

## 🗑️ Cara Menghapus Materi

1. **Hapus file MDX** dari folder `content/`
   - Contoh: hapus `content/struktur-atom/materi-lama.mdx`

2. **Hapus file terkait** (opsional):
   - Hapus gambar cover dari `public/images/`
   - Hapus file download dari `public/files/`

3. Refresh browser, materi akan hilang dari website

## 🎨 Tips Membuat Materi Berkualitas

### Gambar Cover
- Gunakan gambar yang relevan dengan materi
- Ukuran: 1200x630 px (rasio 1.91:1)
- Format: JPG atau PNG
- Ukuran file: maksimal 500 KB

### File Download
- **PDF**: Untuk materi teks dan gambar
- **PPTX**: Untuk slide presentasi
- **DOCX**: Untuk dokumen yang bisa diedit
- Ukuran file: usahakan di bawah 5 MB

### Menulis Deskripsi
- Singkat dan jelas (1-2 kalimat)
- Jelaskan manfaat mempelajari materi
- Gunakan bahasa yang mudah dipahami

### Kategori yang Tersedia
- `struktur-atom`: Untuk materi tentang struktur atom
- `sistem-periodik-unsur`: Untuk materi tentang sistem periodik

## 🔄 Workflow Menambah Materi

\`\`\`
1. Siapkan file (gambar + PDF)
   ↓
2. Upload ke folder public/
   ↓
3. Buat file MDX di content/
   ↓
4. Isi frontmatter & konten
   ↓
5. Simpan & refresh browser
   ↓
6. Materi muncul di website! ✅
\`\`\`

## 🚀 Deploy ke Internet

Setelah menambah/edit materi, deploy ke Vercel:

### Cara 1: Dari v0 (Jika masih di v0)
1. Klik tombol **"Publish"** di pojok kanan atas
2. Ikuti instruksi untuk deploy ke Vercel

### Cara 2: Dari GitHub
1. Push perubahan ke GitHub:
   \`\`\`bash
   git add .
   git commit -m "Tambah materi baru"
   git push
   \`\`\`
2. Vercel akan otomatis deploy perubahan

### Cara 3: Manual dari Komputer
1. Install Vercel CLI:
   \`\`\`bash
   npm install -g vercel
   \`\`\`
2. Deploy:
   \`\`\`bash
   vercel
   \`\`\`

## ❓ Troubleshooting

### Materi tidak muncul?
- Pastikan file MDX ada di folder `content/kategori/`
- Cek frontmatter sudah lengkap dan benar
- Pastikan `category` sesuai dengan nama folder
- Refresh browser dengan Ctrl+F5 (hard refresh)

### Gambar tidak muncul?
- Pastikan file gambar ada di `public/images/`
- Cek path di `coverImage` benar (harus diawali `/images/`)
- Cek nama file tidak ada spasi atau karakter khusus

### File download tidak bisa diunduh?
- Pastikan file ada di `public/files/`
- Cek path di `downloadFiles.url` benar (harus diawali `/files/`)
- Cek ukuran file tidak terlalu besar (maksimal 50 MB)

## 📞 Butuh Bantuan?

Jika ada pertanyaan atau masalah, Anda bisa:
1. Baca dokumentasi Next.js: https://nextjs.org/docs
2. Baca dokumentasi Contentlayer: https://contentlayer.dev
3. Cek file `README.md` untuk informasi teknis

---

**Selamat mengelola perpustakaan pembelajaran Anda! 🎉**
