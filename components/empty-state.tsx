import { FileQuestion } from "lucide-react"

interface EmptyStateProps {
  message?: string
}

export function EmptyState({
  message = "Tidak ada materi yang sesuai. Coba kata kunci lain atau ubah filter.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <FileQuestion className="h-16 w-16 text-muted-foreground mb-4" />
      <p className="text-muted-foreground max-w-md">{message}</p>
    </div>
  )
}
