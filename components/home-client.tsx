"use client"

import { useState, useMemo } from "react"
import type { Material } from "contentlayer/generated"
import { MaterialCard } from "@/components/material-card"
import { SearchInput } from "@/components/search-input"
import { CategoryFilter } from "@/components/category-filter"
import { SortControl } from "@/components/sort-control"
import { EmptyState } from "@/components/empty-state"

interface HomeClientProps {
  materials: Material[]
}

export function HomeClient({ materials }: HomeClientProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest")

  const filteredAndSortedMaterials = useMemo(() => {
    let filtered = materials

    // Filter by search query
    if (searchQuery) {
      const lowercaseQuery = searchQuery.toLowerCase()
      filtered = filtered.filter((material) => {
        return (
          material.title.toLowerCase().includes(lowercaseQuery) ||
          material.excerpt.toLowerCase().includes(lowercaseQuery) ||
          material.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
        )
      })
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter((material) => material.category === selectedCategory)
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      const dateA = new Date(a.publishedAt).getTime()
      const dateB = new Date(b.publishedAt).getTime()
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB
    })

    return sorted
  }, [materials, searchQuery, selectedCategory, sortOrder])

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="w-full md:w-96">
          <SearchInput value={searchQuery} onChange={setSearchQuery} placeholder="Cari materi..." />
        </div>

        <div className="flex flex-wrap gap-4 items-center">
          <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
          <SortControl value={sortOrder} onChange={setSortOrder} />
        </div>
      </div>

      {filteredAndSortedMaterials.length > 0 ? (
        <>
          <div className="text-sm text-muted-foreground">Menampilkan {filteredAndSortedMaterials.length} materi</div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedMaterials.map((material) => (
              <MaterialCard key={material.slug} material={material} />
            ))}
          </div>
        </>
      ) : (
        <EmptyState />
      )}
    </div>
  )
}
