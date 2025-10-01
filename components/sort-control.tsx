"use client"

import { ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface SortControlProps {
  value: "newest" | "oldest"
  onChange: (value: "newest" | "oldest") => void
}

export function SortControl({ value, onChange }: SortControlProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <ArrowUpDown className="h-4 w-4 mr-2" />
          {value === "newest" ? "Terbaru" : "Terlama"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onChange("newest")}>Terbaru</DropdownMenuItem>
        <DropdownMenuItem onClick={() => onChange("oldest")}>Terlama</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
