"use client"

import { Button } from "@/components/ui/button"

interface CategoryFilterProps {
  selected: string | null
  onSelect: (category: string | null) => void
}

const categories = [
  { label: "Semua", value: null },
  { label: "Struktur Atom", value: "Struktur Atom" },
  { label: "Sistem Periodik Unsur", value: "Sistem Periodik Unsur" },
]

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <Button
          key={category.label}
          variant={selected === category.value ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(category.value)}
        >
          {category.label}
        </Button>
      ))}
    </div>
  )
}
