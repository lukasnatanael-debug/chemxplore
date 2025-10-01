# Perpustakaan Kimia X

Perpustakaan digital untuk bahan ajar kimia berkualitas tinggi, khususnya tentang Struktur Atom dan Sistem Periodik Unsur.

## 🚀 Fitur

- ✅ Bahan ajar berkualitas tinggi dalam Bahasa Indonesia
- ✅ Dua kategori utama: Struktur Atom dan Sistem Periodik Unsur
- ✅ Pencarian dan filter materi
- ✅ Desain responsif dan modern
- ✅ Mode gelap otomatis
- ✅ SEO optimal dengan sitemap dan metadata
- ✅ Performa tinggi dengan Next.js 15

## 📚 Teknologi

- **Framework:** Next.js 15 dengan App Router
- **Bahasa:** TypeScript
- **Styling:** Tailwind CSS v4
- **Konten:** MDX dengan Contentlayer
- **Deployment:** Vercel

## 🛠️ Instalasi

### Prasyarat

- Node.js 18+ atau 20+
- pnpm (disarankan) atau npm

### Langkah Instalasi

1. Clone repository:
\`\`\`bash
git clone <repository-url>
cd perpustakaan-kimia
\`\`\`

2. Install dependencies:
\`\`\`bash
pnpm install
\`\`\`

3. Jalankan development server:
\`\`\`bash
pnpm dev
\`\`\`

4. Buka browser di [http://localhost:3000](http://localhost:3000)

## 📝 Menambahkan Materi Baru

### 1. Siapkan Gambar Cover

Letakkan gambar cover di folder `public/covers/`:
\`\`\`
public/covers/nama-materi.jpg
\`\`\`

### 2. Buat File MDX

Buat file MDX baru di folder kategori yang sesuai:

**Untuk Struktur Atom:**
\`\`\`
content/struktur-atom/nama-materi.mdx
\`\`\`

**Untuk Sistem Periodik Unsur:**
\`\`\`
content/sistem-periodik-unsur/nama-materi.mdx
\`\`\`

### 3. Tambahkan Frontmatter

Setiap file MDX harus dimulai dengan frontmatter:

\`\`\`mdx
---
title: "Judul Materi"
category: "Struktur Atom" # atau "Sistem Periodik Unsur"
excerpt: "Deskripsi singkat materi (160-200 karakter)"
coverImage: "/covers/nama-materi.jpg"
coverAlt: "Deskripsi gambar untuk aksesibilitas"
publishedAt: "2024-02-15"
tags: ["tag1", "tag2", "tag3"]
---
\`\`\`

### 4. Tulis Konten

Tulis konten materi menggunakan Markdown dengan komponen khusus:

\`\`\`mdx
## Judul Bagian

Paragraf teks dengan **tebal** dan *miring*.

### Sub-judul

<Catatan>
Ini adalah catatan penting untuk pembaca.
</Catatan>

<Contoh>
Ini adalah contoh yang membantu pemahaman.
</Contoh>

### Rumus Matematika

Gunakan LaTeX untuk rumus:
$$E = mc^2$$

### Tabel

| Kolom 1 | Kolom 2 |
|---------|---------|
| Data 1  | Data 2  |

### Daftar

- Item 1
- Item 2
- Item 3
\`\`\`

### 5. Deploy

Setelah menambahkan materi baru:

\`\`\`bash
git add .
git commit -m "Tambah materi: Judul Materi"
git push
\`\`\`

Vercel akan otomatis build dan deploy perubahan.

## 📁 Struktur Folder

\`\`\`
perpustakaan-kimia/
├── app/                      # Next.js App Router
│   ├── kategori/            # Halaman kategori
│   ├── materi/              # Halaman detail materi
│   ├── tentang/             # Halaman tentang
│   ├── pustaka/             # Halaman pustaka
│   ├── layout.tsx           # Layout utama
│   ├── page.tsx             # Homepage
│   ├── sitemap.ts           # Sitemap generator
│   └── robots.ts            # Robots.txt
├── components/              # Komponen React
│   ├── ui/                  # Komponen UI dasar
│   ├── header.tsx           # Header navigasi
│   ├── footer.tsx           # Footer
│   ├── material-card.tsx    # Kartu materi
│   └── mdx-components.tsx   # Komponen MDX
├── content/                 # Konten MDX
│   ├── struktur-atom/       # Materi struktur atom
│   └── sistem-periodik-unsur/ # Materi sistem periodik
├── lib/                     # Utility functions
│   ├── materials.ts         # Fungsi materi
│   ├── utils.ts             # Utility umum
│   └── json-ld.ts           # Structured data
├── public/                  # File statis
│   └── covers/              # Gambar cover materi
├── contentlayer.config.ts   # Konfigurasi Contentlayer
├── next.config.mjs          # Konfigurasi Next.js
├── package.json             # Dependencies
└── README.md                # Dokumentasi ini
\`\`\`

## 🎨 Komponen MDX Khusus

### Catatan

\`\`\`mdx
<Catatan>
Informasi penting yang perlu diperhatikan pembaca.
</Catatan>
\`\`\`

### Contoh

\`\`\`mdx
<Contoh>
Contoh konkret untuk memperjelas konsep.
</Contoh>
\`\`\`

### Rumus Matematika

\`\`\`mdx
Inline: $$E = mc^2$$

Block:
$$
\frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$
\`\`\`

## 🔧 Konfigurasi

### Environment Variables

Tidak ada environment variables yang diperlukan untuk development lokal.

Untuk production, pastikan `metadataBase` di `app/layout.tsx` sesuai dengan domain Anda.

### Vercel Deployment

1. Push repository ke GitHub
2. Import project di Vercel
3. Vercel akan otomatis detect Next.js dan deploy

## 📄 Lisensi

Konten dilisensikan di bawah Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0).

## 👤 Penulis

Semua bahan ajar ditulis oleh **Nurul Adinda Shalsabila**.

## 📧 Kontak

Untuk pertanyaan atau saran, hubungi: info@perpustakaankimia.id

## 🙏 Kontribusi

Saat ini, hanya admin yang dapat menambahkan konten. Jika Anda memiliki saran materi atau menemukan kesalahan, silakan hubungi kami melalui email.
\`\`\`
