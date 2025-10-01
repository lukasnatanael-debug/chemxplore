import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock, User, Download, FileText } from "lucide-react"
import { getMaterialBySlug, getRelatedMaterials, getAllMaterials } from "@/lib/materials"
import { formatDate, getCategoryColor, getCategorySlug } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MaterialCard } from "@/components/material-card"
import { useMDXComponent } from "next-contentlayer/hooks"
import mdxComponents from "@/components/mdx-components"
import type { Metadata } from "next"
import { generateArticleJsonLd } from "@/lib/json-ld"

interface MaterialPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const materials = getAllMaterials()
  return materials.map((material) => ({
    slug: material.slug,
  }))
}

export async function generateMetadata({ params }: MaterialPageProps): Promise<Metadata> {
  const material = getMaterialBySlug(params.slug)

  if (!material) {
    return {
      title: "Materi Tidak Ditemukan",
    }
  }

  return {
    title: `${material.title} - Perpustakaan Kimia X`,
    description: material.excerpt,
    openGraph: {
      title: material.title,
      description: material.excerpt,
      type: "article",
      publishedTime: material.publishedAt,
      authors: [material.authorName],
      images: [
        {
          url: material.coverImage,
          alt: material.coverAlt || material.title,
        },
      ],
    },
  }
}

export default function MaterialPage({ params }: MaterialPageProps) {
  const material = getMaterialBySlug(params.slug)

  if (!material) {
    notFound()
  }

  const relatedMaterials = getRelatedMaterials(material.slug, material.category, 3)
  const MDXContent = useMDXComponent(material.body.code)

  const jsonLd = generateArticleJsonLd(material)

  const hasDownloadFiles = material.downloadFiles && material.downloadFiles.length > 0

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="min-h-screen">
        {/* Hero Section */}
        <section className="border-b bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-4xl mx-auto">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Beranda
              </Link>

              <Badge variant="outline" className={`${getCategoryColor(material.category)} mb-4`}>
                {material.category}
              </Badge>

              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">{material.title}</h1>

              <p className="text-lg text-muted-foreground mb-8 text-pretty">{material.excerpt}</p>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{material.authorName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(material.publishedAt)}</span>
                </div>
                {!hasDownloadFiles && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{material.readingTime} menit baca</span>
                  </div>
                )}
              </div>

              <div className="relative aspect-[21/9] rounded-lg overflow-hidden">
                <Image
                  src={material.coverImage || "/placeholder.svg"}
                  alt={material.coverAlt || material.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {hasDownloadFiles && (
          <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">Unduh Materi Pembelajaran</h2>
              <p className="text-muted-foreground mb-6">
                Materi pembelajaran tersedia untuk diunduh dan dibaca secara offline. Pilih file yang ingin Anda unduh:
              </p>
              <div className="grid gap-4">
                {material.downloadFiles.map((file: any, index: number) => (
                  <a
                    key={index}
                    href={file.url}
                    download
                    className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors group"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium group-hover:text-primary transition-colors">{file.title}</h3>
                      {file.description && <p className="text-sm text-muted-foreground mt-1">{file.description}</p>}
                      {file.size && <p className="text-xs text-muted-foreground mt-1">Ukuran: {file.size}</p>}
                    </div>
                    <Download className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Content Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <MDXContent components={mdxComponents} />
            </div>

            {/* Tags */}
            {material.tags.length > 0 && (
              <div className="mt-12 pt-8 border-t">
                <h3 className="text-sm font-medium mb-3">Tag:</h3>
                <div className="flex flex-wrap gap-2">
                  {material.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row gap-4">
              <Button asChild variant="outline">
                <Link href="/">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Kembali ke Beranda
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href={`/kategori/${getCategorySlug(material.category)}`}>Lihat materi dalam kategori ini</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Related Materials */}
        {relatedMaterials.length > 0 && (
          <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-bold mb-8">Materi Terkait</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedMaterials.map((relatedMaterial) => (
                  <MaterialCard key={relatedMaterial.slug} material={relatedMaterial} />
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </>
  )
}
