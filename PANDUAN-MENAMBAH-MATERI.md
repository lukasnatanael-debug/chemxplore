# Panduan Menambahkan Materi Pembelajaran

Dokumen ini menjelaskan cara menambahkan materi pembelajaran baru ke Perpustakaan Kimia X.

## Struktur Folder

Semua materi pembelajaran disimpan dalam folder `content/` dengan struktur berikut:

\`\`\`
content/
├── struktur-atom/          # Materi kategori Struktur Atom
│   ├── materi-1.mdx
│   ├── materi-2.mdx
│   └── ...
└── sistem-periodik-unsur/  # Materi kategori Sistem Periodik Unsur
    ├── materi-1.mdx
    ├── materi-2.mdx
    └── ...
\`\`\`

## Cara Menambahkan Materi Baru

### Langkah 1: Buat File MDX Baru

Buat file baru dengan ekstensi `.mdx` di folder kategori yang sesuai:

- Untuk materi Struktur Atom: `content/struktur-atom/nama-materi.mdx`
- Untuk materi Sistem Periodik Unsur: `content/sistem-periodik-unsur/nama-materi.mdx`

**Aturan Penamaan File:**
- Gunakan huruf kecil semua
- Pisahkan kata dengan tanda hubung (-)
- Contoh: `teori-atom-modern.mdx`, `konfigurasi-elektron.mdx`

### Langkah 2: Tambahkan Frontmatter

Setiap file MDX harus dimulai dengan frontmatter (metadata) yang diapit oleh `---`. Berikut adalah template lengkap:

\`\`\`mdx
---
title: "Judul Materi Pembelajaran"
category: "Struktur Atom"  # atau "Sistem Periodik Unsur"
excerpt: "Deskripsi singkat materi (1-2 kalimat) yang akan ditampilkan di kartu materi"
coverImage: "/placeholder.svg?height=400&width=800"
coverAlt: "Deskripsi alternatif gambar untuk aksesibilitas"
publishedAt: "2024-01-20"  # Format: YYYY-MM-DD
tags: ["tag1", "tag2", "tag3"]  # Minimal 2-4 tag
downloadFiles:  # OPSIONAL - untuk materi yang bisa diunduh
  - title: "Nama File yang Ditampilkan.pdf"
    description: "Deskripsi singkat tentang file ini"
    url: "/files/nama-file-asli.pdf"
    size: "2.5 MB"
  - title: "File Kedua.pdf"
    description: "Deskripsi file kedua"
    url: "/files/file-kedua.pdf"
    size: "1.2 MB"
---
\`\`\`

### Langkah 3: Tulis Konten Materi

Setelah frontmatter, tulis konten materi menggunakan format Markdown:

\`\`\`mdx
## Judul Bagian Utama

Paragraf penjelasan materi...

### Sub-judul

Penjelasan lebih detail...

#### Sub-sub-judul

Detail lebih lanjut...
\`\`\`

## Dua Jenis Materi

### A. Materi dengan Konten Lengkap di Website

Jika Anda ingin menampilkan seluruh konten materi di website (tanpa perlu unduh file):

\`\`\`mdx
---
title: "Pengenalan Struktur Atom"
category: "Struktur Atom"
excerpt: "Memahami konsep dasar struktur atom dan partikel penyusunnya"
coverImage: "/placeholder.svg?height=400&width=800"
coverAlt: "Diagram struktur atom"
publishedAt: "2024-01-15"
tags: ["atom", "partikel subatomik", "dasar kimia"]
---

## Pendahuluan

Atom adalah unit terkecil dari suatu unsur...

## Partikel Penyusun Atom

### Proton
- Bermuatan positif
- Terletak di inti atom

### Neutron
- Tidak bermuatan
- Terletak di inti atom

### Elektron
- Bermuatan negatif
- Mengelilingi inti atom

## Kesimpulan

Pemahaman tentang struktur atom adalah fondasi penting...
\`\`\`

### B. Materi dengan File Download

Jika Anda ingin menyediakan file PDF/dokumen untuk diunduh:

\`\`\`mdx
---
title: "Teori Atom Modern dan Mekanika Kuantum"
category: "Struktur Atom"
excerpt: "Pelajari konsep teori atom modern dan mekanika kuantum"
coverImage: "/placeholder.svg?height=400&width=800"
coverAlt: "Ilustrasi mekanika kuantum"
publishedAt: "2024-01-20"
tags: ["mekanika kuantum", "orbital", "teori atom"]
downloadFiles:
  - title: "Materi Lengkap - Teori Atom Modern.pdf"
    description: "Materi pembelajaran lengkap (Format PDF, 25 halaman)"
    url: "/files/teori-atom-modern.pdf"
    size: "2.5 MB"
  - title: "Latihan Soal dan Pembahasan.pdf"
    description: "Kumpulan soal latihan beserta pembahasan"
    url: "/files/latihan-teori-atom.pdf"
    size: "1.8 MB"
---

## Tentang Materi Ini

Materi pembelajaran ini membahas secara mendalam tentang teori atom modern...

### Yang Akan Anda Pelajari:

- Perkembangan teori atom
- Prinsip ketidakpastian Heisenberg
- Persamaan gelombang Schrödinger
- Konsep orbital atom

### Cara Menggunakan Materi:

1. Unduh file PDF materi pembelajaran di atas
2. Baca materi secara berurutan
3. Kerjakan latihan soal
4. Gunakan pembahasan untuk memeriksa jawaban

## Prasyarat

Sebelum mempelajari materi ini, pastikan Anda sudah memahami:
- Konsep dasar struktur atom
- Model atom Bohr
\`\`\`

## Menyimpan File Download

Jika materi Anda memiliki file untuk diunduh (PDF, DOCX, dll):

1. Buat folder `public/files/` jika belum ada
2. Simpan file Anda di folder tersebut
3. Gunakan path `/files/nama-file.pdf` di frontmatter

Contoh struktur:
\`\`\`
public/
└── files/
    ├── teori-atom-modern.pdf
    ├── latihan-teori-atom.pdf
    └── sistem-periodik-lengkap.pdf
\`\`\`

## Menambahkan Gambar Cover

### Opsi 1: Menggunakan Placeholder (Sementara)

Gunakan URL placeholder dengan query deskripsi gambar:

\`\`\`yaml
coverImage: "/placeholder.svg?height=400&width=800"
\`\`\`

### Opsi 2: Menggunakan Gambar Sendiri

1. Simpan gambar di folder `public/images/`
2. Gunakan path relatif:

\`\`\`yaml
coverImage: "/images/struktur-atom-cover.jpg"
\`\`\`

**Rekomendasi Ukuran Gambar:**
- Lebar: 800-1200px
- Tinggi: 400-600px
- Rasio aspek: 21:9 atau 16:9
- Format: JPG atau PNG
- Ukuran file: < 500KB untuk performa optimal

## Format Penulisan Konten

### Heading (Judul)

\`\`\`markdown
## Judul Utama (H2)
### Sub-judul (H3)
#### Sub-sub-judul (H4)
\`\`\`

### Paragraf

Tulis paragraf normal tanpa format khusus. Pisahkan paragraf dengan baris kosong.

### List (Daftar)

**Bullet list:**
\`\`\`markdown
- Item pertama
- Item kedua
- Item ketiga
\`\`\`

**Numbered list:**
\`\`\`markdown
1. Langkah pertama
2. Langkah kedua
3. Langkah ketiga
\`\`\`

### Teks Tebal dan Miring

\`\`\`markdown
**Teks tebal**
*Teks miring*
***Teks tebal dan miring***
\`\`\`

### Link

\`\`\`markdown
[Teks link](https://url-tujuan.com)
\`\`\`

### Gambar dalam Konten

\`\`\`markdown
![Deskripsi gambar](/images/nama-gambar.jpg)
\`\`\`

### Rumus Matematika

Gunakan LaTeX dengan double dollar signs:

\`\`\`markdown
$$E = mc^2$$

$$a^2 + b^2 = c^2$$
\`\`\`

### Catatan Khusus

\`\`\`markdown
<Catatan>
Ini adalah catatan penting yang perlu diperhatikan oleh pembaca.
</Catatan>
\`\`\`

### Contoh

\`\`\`markdown
<Contoh>
Ini adalah contoh untuk memperjelas konsep yang dijelaskan.
</Contoh>
\`\`\`

### Peringatan

\`\`\`markdown
<Peringatan>
Ini adalah peringatan penting yang harus diperhatikan.
</Peringatan>
\`\`\`

## Contoh Lengkap

Berikut adalah contoh lengkap file materi dengan file download:

\`\`\`mdx
---
title: "Konfigurasi Elektron dan Diagram Orbital"
category: "Struktur Atom"
excerpt: "Memahami cara menentukan konfigurasi elektron dan menggambar diagram orbital untuk berbagai atom"
coverImage: "/placeholder.svg?height=400&width=800"
coverAlt: "Diagram konfigurasi elektron dan orbital"
publishedAt: "2024-01-25"
tags: ["konfigurasi elektron", "orbital", "diagram orbital", "aturan aufbau"]
downloadFiles:
  - title: "Panduan Lengkap Konfigurasi Elektron.pdf"
    description: "Materi lengkap dengan contoh soal dan pembahasan (30 halaman)"
    url: "/files/konfigurasi-elektron-lengkap.pdf"
    size: "3.2 MB"
  - title: "Tabel Periodik dengan Konfigurasi Elektron.pdf"
    description: "Tabel periodik yang menampilkan konfigurasi elektron setiap unsur"
    url: "/files/tabel-periodik-konfigurasi.pdf"
    size: "1.5 MB"
---

## Tentang Materi Ini

Materi ini membahas cara menentukan konfigurasi elektron atom dan menggambar diagram orbital berdasarkan prinsip-prinsip mekanika kuantum.

### Topik yang Dibahas:

- Aturan Aufbau
- Prinsip Pauli
- Aturan Hund
- Konfigurasi elektron unsur periode 1-4
- Diagram orbital dan notasi kotak
- Elektron valensi dan elektron inti

### Cara Menggunakan Materi:

1. **Unduh file PDF** di bagian atas halaman ini
2. **Pelajari teori** pada bab 1-3 terlebih dahulu
3. **Praktikkan** dengan mengerjakan contoh soal di bab 4
4. **Uji pemahaman** dengan latihan soal di bab 5
5. **Gunakan tabel periodik** sebagai referensi cepat

<Catatan>
Pastikan Anda sudah memahami konsep bilangan kuantum sebelum mempelajari materi ini.
</Catatan>

## Prasyarat

Sebelum mempelajari materi ini, Anda harus sudah memahami:

- Struktur atom dan partikel penyusunnya
- Konsep tingkat energi dan kulit elektron
- Bilangan kuantum (n, l, m, s)
- Model atom Bohr

## Referensi Tambahan

Untuk memperdalam pemahaman:

- **Video**: Cari "konfigurasi elektron" di YouTube
- **Simulasi**: PhET Interactive Simulations - Build an Atom
- **Buku**: Kimia Dasar untuk SMA/MA Kelas X

## Pertanyaan Umum

**Q: Bagaimana cara menentukan konfigurasi elektron ion?**  
A: Lihat pembahasan lengkap di halaman 18-20 pada file PDF.

**Q: Apa perbedaan konfigurasi elektron dan diagram orbital?**  
A: Konfigurasi elektron menunjukkan distribusi elektron dalam orbital, sedangkan diagram orbital menunjukkan arah spin elektron.
\`\`\`

## Tips Menulis Materi Berkualitas

1. **Gunakan bahasa yang jelas dan mudah dipahami**
2. **Berikan contoh konkret** untuk setiap konsep
3. **Tambahkan catatan penting** menggunakan komponen `<Catatan>`
4. **Sertakan rumus matematika** dengan format LaTeX yang benar
5. **Gunakan heading** untuk struktur yang jelas
6. **Tambahkan tag yang relevan** untuk memudahkan pencarian
7. **Tulis excerpt yang menarik** untuk menarik perhatian pembaca
8. **Pilih gambar cover yang relevan** dan berkualitas baik

## Checklist Sebelum Publish

- [ ] File disimpan di folder kategori yang benar
- [ ] Nama file menggunakan format kebab-case
- [ ] Frontmatter lengkap dan valid
- [ ] Category sesuai (Struktur Atom atau Sistem Periodik Unsur)
- [ ] Excerpt ditulis dengan jelas (1-2 kalimat)
- [ ] Cover image tersedia
- [ ] Tanggal publish dalam format YYYY-MM-DD
- [ ] Minimal 2-4 tag ditambahkan
- [ ] Jika ada file download, file sudah disimpan di `public/files/`
- [ ] Konten ditulis dengan struktur yang jelas
- [ ] Rumus matematika menggunakan format LaTeX yang benar
- [ ] Tidak ada typo atau kesalahan penulisan

## Troubleshooting

### Materi tidak muncul di website

1. Pastikan file disimpan di folder `content/struktur-atom/` atau `content/sistem-periodik-unsur/`
2. Periksa format frontmatter (harus diapit `---`)
3. Pastikan `category` sesuai dengan nama folder
4. Restart development server

### Gambar tidak muncul

1. Periksa path gambar (harus dimulai dengan `/`)
2. Pastikan file gambar ada di folder `public/`
3. Periksa ekstensi file (jpg, png, svg)

### File download tidak bisa diunduh

1. Pastikan file ada di folder `public/files/`
2. Periksa path URL di frontmatter
3. Pastikan nama file tidak mengandung spasi (gunakan `-` atau `_`)

## Bantuan

Jika Anda mengalami kesulitan, silakan:

1. Periksa contoh materi yang sudah ada di folder `content/`
2. Baca dokumentasi Contentlayer: https://contentlayer.dev
3. Baca dokumentasi MDX: https://mdxjs.com

---

**Selamat membuat materi pembelajaran!** 🎓
