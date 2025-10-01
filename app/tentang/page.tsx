import type { Metadata } from "next"
import { BookOpen, User } from "lucide-react"

export const metadata: Metadata = {
  title: "Tentang - Perpustakaan Kimia X",
  description: "Pelajari lebih lanjut tentang Perpustakaan Kimia X dan penulis kami, Nurul Adinda Shalsabila.",
}

export default function TentangPage() {
  return (
    <div className="min-h-screen">
      <section className="border-b bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Tentang Kami</h1>
            <p className="text-xl text-muted-foreground">
              Bahan ajar digital kimia untuk siswa SMA/MA        
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl mx-auto space-y-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Tentang ChemXplore</h2>
            </div>
            <div className="prose prose-lg dark:prose-invert">
              <p>
                {"ChemXplore adalah website pembelajaran kimia interaktif yang dirancang khusus untuk siswa kelas X SMA. Website ini menyajikan materi kimia dasar dengan cara yang sederhana, sistematis, dan menarik sehingga mudah dipahami oleh siswa. Melalui ChemXplore, peserta didik dapat mengakses ringkasan materi, modul digital, hingga latihan soal yang membantu mereka mengeksplorasi konsep-konsep kimia secara mandiri maupun bersama guru.\n\nDengan tampilan yang user friendly dan mobile friendly, ChemXplore menjadi ruang belajar digital yang mendorong rasa ingin tahu, serta menumbuhkan keterampilan sains pada peserta didik."}
              </p>
              
            </div>
          </div>

          <div className="border-t pt-12">
            <div className="flex items-center gap-3 mb-4">
              <User className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Penulis</h2>
            </div>
            <div className="prose prose-lg dark:prose-invert">
              <h3 className="text-2xl font-bold">Nurul Adinda Shalsabila</h3>
              <p>
                Mahasiwa S2 Teknologi Pembelajaran, Fakultas Ilmu Pendidikan, Universitas Negeri Yogyakarta             
              </p>
              <p>
                Setiap materi dirancang dengan pendekatan pedagogis yang solid, menggabungkan teori dengan contoh
                praktis untuk membantu siswa membangun pemahaman yang mendalam tentang konsep-konsep kimia.
              </p>
            </div>
          </div>

          <div className="border-t pt-12">
            <h2 className="text-3xl font-bold mb-4">Fokus Materi</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 border rounded-lg">
                <h3 className="text-xl font-bold mb-3">Struktur Atom</h3>
                <p className="text-muted-foreground">
                  Pelajari tentang partikel subatomik, model atom, konfigurasi elektron, dan konsep-konsep fundamental
                  lainnya yang membentuk dasar pemahaman kimia modern.
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="text-xl font-bold mb-3">Sistem Periodik Unsur</h3>
                <p className="text-muted-foreground">
                  Jelajahi organisasi unsur-unsur kimia, tren periodik, sifat-sifat unsur, dan bagaimana sistem periodik
                  membantu kita memahami perilaku kimia.
                </p>
              </div>
            </div>
          </div>

          
        </div>
      </section>
    </div>
  )
}
