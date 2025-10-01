import { notFound } from "next/navigation"
import { getMaterialsByCategory } from "@/lib/materials"
import { MaterialCard } from "@/components/material-card"
import { EmptyState } from "@/components/empty-state"
import type { Metadata } from "next"

interface CategoryPageProps {
  params: {
    slug: string
  }
}

const categoryMap: Record<string, string> = {
  "struktur-atom": "Struktur Atom",
  "sistem-periodik-unsur": "Sistem Periodik Unsur",
}

export async function generateStaticParams() {
  return [{ slug: "struktur-atom" }, { slug: "sistem-periodik-unsur" }]
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const categoryName = categoryMap[params.slug]

  if (!categoryName) {
    return {
      title: "Kategori Tidak Ditemukan",
    }
  }

  return {
    title: `${categoryName} - Perpustakaan Kimia X`,
    description: `Jelajahi semua materi tentang ${categoryName} yang ditulis oleh Nurul Adinda Shalsabila.`,
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const categoryName = categoryMap[params.slug]

  if (!categoryName) {
    notFound()
  }

  const materials = getMaterialsByCategory(categoryName)

  return (
    <div className="min-h-screen">
      <section className="border-b bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{categoryName}</h1>
            <p className="text-xl text-muted-foreground">
              Jelajahi {materials.length} materi tentang {categoryName.toLowerCase()}.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {materials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((material) => (
              <MaterialCard key={material.slug} material={material} />
            ))}
          </div>
        ) : (
          <EmptyState message="Belum ada materi dalam kategori ini. Silakan cek kembali nanti." />
        )}
      </section>
    </div>
  )
}
