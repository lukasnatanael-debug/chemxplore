export function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-3">{"ChemXplore\n"}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Bahan ajar terkurasi tentang Struktur Atom dan Sistem Periodik Unsur.
            </p>
          </div>

          

          <div>
            
            
            <p className="text-sm text-muted-foreground mt-2">
              Kontak:{" "}
              <a href="mailto:info@perpustakaankimia.id" className="text-primary hover:underline">
                {"nuruladinda.2071@student.uny.ac.id\n"}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ChemXplore</p>
        </div>
      </div>
    </footer>
  )
}
