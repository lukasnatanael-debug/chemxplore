import type { Material } from "contentlayer/generated"

export function generateArticleJsonLd(material: Material) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: material.title,
    description: material.excerpt,
    image: material.coverImage,
    datePublished: material.publishedAt,
    dateModified: material.publishedAt,
    author: {
      "@type": "Person",
      name: material.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "Perpustakaan Kimia X",
      logo: {
        "@type": "ImageObject",
        url: "https://perpustakaankimia.vercel.app/logo.png",
      },
    },
    keywords: material.tags.join(", "),
    articleSection: material.category,
    inLanguage: "id-ID",
  }
}

export function generateWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Perpustakaan Kimia X",
    description: "Bahan ajar terkurasi tentang Struktur Atom dan Sistem Periodik Unsur",
    url: "https://perpustakaankimia.vercel.app",
    inLanguage: "id-ID",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://perpustakaankimia.vercel.app/?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  }
}
