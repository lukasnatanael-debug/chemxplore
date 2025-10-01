import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d)
}

export function getCategorySlug(category: string): string {
  return category.toLowerCase().replace(/\s+/g, "-")
}

export function getCategoryColor(category: string): string {
  switch (category) {
    case "Struktur Atom":
      return "bg-primary/10 text-primary border-primary/20"
    case "Sistem Periodik Unsur":
      return "bg-accent/10 text-accent border-accent/20"
    default:
      return "bg-muted text-muted-foreground"
  }
}
