import Link from "next/link"
import { BookOpen } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <BookOpen className="h-6 w-6 text-primary" />
            <span>ChemXplore</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Beranda
            </Link>
            <Link href="/kategori/struktur-atom" className="text-sm font-medium hover:text-primary transition-colors">
              Struktur Atom
            </Link>
            <Link
              href="/kategori/sistem-periodik-unsur"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Sistem Periodik Unsur
            </Link>
            <Link href="/pustaka" className="text-sm font-medium hover:text-primary transition-colors">
              Pustaka
            </Link>
            <Link href="/tentang" className="text-sm font-medium hover:text-primary transition-colors">
              Tentang
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
