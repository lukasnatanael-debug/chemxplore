import { getAllMaterials } from "@/lib/materials"
import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const materials = getAllMaterials()
  const baseUrl = "https://perpustakaankimia.vercel.app"

  const materialUrls = materials.map((material) => ({
    url: `${baseUrl}${material.url}`,
    lastModified: new Date(material.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))

  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/tentang`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/pustaka`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/kategori/struktur-atom`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/kategori/sistem-periodik-unsur`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
  ]

  return [...staticPages, ...materialUrls]
}
