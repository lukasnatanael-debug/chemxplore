import type { Metadata } from "next"
import { ExternalLink } from "lucide-react"

export const metadata: Metadata = {
  title: "Pustaka - Perpustakaan Kimia X",
  description: "Referensi dan sumber daya tambahan untuk pembelajaran kimia.",
}

export default function PustakaPage() {
  const references = [
    {
      category: "Buku Teks",
      items: [
        {
          title: "Kimia untuk SMA/MA Kelas X",
          author: "Kementerian Pendidikan dan Kebudayaan",
          url: "https://buku.kemdikbud.go.id",
        },
        {
          title: "Chemistry: The Central Science",
          author: "Brown, LeMay, Bursten, Murphy, Woodward",
          url: "#",
        },
        {
          title: "General Chemistry: Principles and Modern Applications",
          author: "Petrucci, Herring, Madura, Bissonnette",
          url: "#",
        },
      ],
    },
    {
      category: "Sumber Online",
      items: [
        {
          title: "Khan Academy - Chemistry",
          author: "Khan Academy",
          url: "https://www.khanacademy.org/science/chemistry",
        },
        {
          title: "ChemGuide",
          author: "Jim Clark",
          url: "https://www.chemguide.co.uk",
        },
        {
          title: "LibreTexts Chemistry",
          author: "LibreTexts",
          url: "https://chem.libretexts.org",
        },
      ],
    },
    {
      category: "Jurnal & Artikel Ilmiah",
      items: [
        {
          title: "Journal of Chemical Education",
          author: "American Chemical Society",
          url: "https://pubs.acs.org/journal/jceda8",
        },
        {
          title: "Chemistry Education Research and Practice",
          author: "Royal Society of Chemistry",
          url: "https://pubs.rsc.org/en/journals/journalissues/rp",
        },
      ],
    },
    {
      category: "Alat & Simulasi",
      items: [
        {
          title: "PhET Interactive Simulations",
          author: "University of Colorado Boulder",
          url: "https://phet.colorado.edu/id/simulations/filter?subjects=chemistry",
        },
        {
          title: "Periodic Table - Royal Society of Chemistry",
          author: "Royal Society of Chemistry",
          url: "https://www.rsc.org/periodic-table",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen">
      <section className="border-b bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Pustaka</h1>
            <p className="text-xl text-muted-foreground">
              Referensi dan sumber daya tambahan untuk memperdalam pemahaman kimia Anda.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          {references.map((section) => (
            <div key={section.category}>
              <h2 className="text-2xl font-bold mb-6">{section.category}</h2>
              <div className="space-y-4">
                {section.items.map((item, index) => (
                  <div key={index} className="p-6 border rounded-lg hover:border-primary/50 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{item.author}</p>
                        {item.url !== "#" && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                          >
                            Kunjungi sumber
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          
        </div>
      </section>
    </div>
  )
}
