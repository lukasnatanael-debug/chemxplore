import { allMaterials } from "../.contentlayer/generated"
import type { Material } from "../.contentlayer/generated"

export function getAllMaterials(): Material[] {
  return allMaterials.sort((a, b) => {
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  })
}

export function getMaterialBySlug(slug: string): Material | undefined {
  return allMaterials.find((material) => material.slug === slug)
}

export function getMaterialsByCategory(category: string): Material[] {
  return allMaterials
    .filter((material) => material.category === category)
    .sort((a, b) => {
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    })
}

export function getRelatedMaterials(currentSlug: string, category: string, limit = 3): Material[] {
  return allMaterials
    .filter((material) => material.category === category && material.slug !== currentSlug)
    .sort((a, b) => {
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    })
    .slice(0, limit)
}

export function searchMaterials(query: string): Material[] {
  const lowercaseQuery = query.toLowerCase()
  return allMaterials.filter((material) => {
    return (
      material.title.toLowerCase().includes(lowercaseQuery) ||
      material.excerpt.toLowerCase().includes(lowercaseQuery) ||
      material.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
    )
  })
}
