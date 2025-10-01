import Image from "next/image"
import type { ReactNode } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info, Lightbulb } from "lucide-react"

const components = {
  h1: ({ children }: { children: ReactNode }) => <h1 className="text-4xl font-bold mt-8 mb-4">{children}</h1>,
  h2: ({ children }: { children: ReactNode }) => <h2 className="text-3xl font-bold mt-8 mb-4">{children}</h2>,
  h3: ({ children }: { children: ReactNode }) => <h3 className="text-2xl font-bold mt-6 mb-3">{children}</h3>,
  h4: ({ children }: { children: ReactNode }) => <h4 className="text-xl font-bold mt-4 mb-2">{children}</h4>,
  p: ({ children }: { children: ReactNode }) => <p className="mb-4 leading-relaxed">{children}</p>,
  ul: ({ children }: { children: ReactNode }) => <ul className="list-disc list-inside mb-4 space-y-2">{children}</ul>,
  ol: ({ children }: { children: ReactNode }) => (
    <ol className="list-decimal list-inside mb-4 space-y-2">{children}</ol>
  ),
  li: ({ children }: { children: ReactNode }) => <li className="ml-4">{children}</li>,
  blockquote: ({ children }: { children: ReactNode }) => (
    <blockquote className="border-l-4 border-primary pl-4 italic my-4 text-muted-foreground">{children}</blockquote>
  ),
  table: ({ children }: { children: ReactNode }) => (
    <div className="overflow-x-auto my-6">
      <table className="w-full border-collapse">{children}</table>
    </div>
  ),
  th: ({ children }: { children: ReactNode }) => (
    <th className="border border-border bg-muted px-4 py-2 text-left font-bold">{children}</th>
  ),
  td: ({ children }: { children: ReactNode }) => <td className="border border-border px-4 py-2">{children}</td>,
  Image: (props: any) => <Image {...props} className="rounded-lg my-6" />,
  Catatan: ({ children }: { children: ReactNode }) => (
    <Alert className="my-6">
      <Info className="h-4 w-4" />
      <AlertTitle>Catatan</AlertTitle>
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  ),
  Contoh: ({ children }: { children: ReactNode }) => (
    <Alert className="my-6 border-accent">
      <Lightbulb className="h-4 w-4 text-accent" />
      <AlertTitle className="text-accent">Contoh</AlertTitle>
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  ),
}

export default components
