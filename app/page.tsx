import { getAllMaterials } from "@/lib/materials"
import { HomeClient } from "@/components/home-client"
import type { Metadata } from "next"
import { generateWebsiteJsonLd } from "@/lib/json-ld"

export const metadata: Metadata = {
  title: "Perpustakaan Kimia X - Bahan Ajar Struktur Atom dan Sistem Periodik Unsur",
  description:
    "Bahan ajar terkurasi tentang Struktur Atom dan Sistem Periodik Unsur yang ditulis oleh Nurul Adinda Shalsabila.",
  openGraph: {
    title: "Perpustakaan Kimia X",
    description: "Bahan ajar terkurasi tentang Struktur Atom dan Sistem Periodik Unsur.",
    type: "website",
  },
}

export default function HomePage() {
  const materials = getAllMaterials()
  const jsonLd = generateWebsiteJsonLd()

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="min-h-screen">
        <section className="border-b bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">{"ChemXplore"}</h1>
              <p className="text-xl md:text-2xl text-muted-foreground">
                Bahan ajar terkurasi tentang Struktur Atom dan Sistem Periodik Unsur.
              </p>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <HomeClient materials={materials} />
        </section>
      </div>
    </>
  )
}
