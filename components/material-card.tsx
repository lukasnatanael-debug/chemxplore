import Link from "next/link"
import Image from "next/image"
import { Calendar, Clock, User } from "lucide-react"
import type { Material } from "contentlayer/generated"
import { formatDate, getCategoryColor } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Card, CardFooter, CardHeader } from "@/components/ui/card"

interface MaterialCardProps {
  material: Material
}

export function MaterialCard({ material }: MaterialCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
      <Link href={material.url} className="block">
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={material.coverImage || "/placeholder.svg"}
            alt={material.coverAlt || material.title}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      </Link>

      <CardHeader className="flex-1">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="outline" className={getCategoryColor(material.category)}>
            {material.category}
          </Badge>
        </div>

        <Link href={material.url}>
          <h3 className="text-xl font-bold leading-tight hover:text-primary transition-colors line-clamp-2">
            {material.title}
          </h3>
        </Link>

        <p className="text-muted-foreground text-sm mt-2 line-clamp-3">{material.excerpt}</p>
      </CardHeader>

      <CardFooter className="flex flex-col gap-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-4 w-full">
          <div className="flex items-center gap-1">
            <User className="h-3 w-3" />
            <span>{material.authorName}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{material.readingTime} menit</span>
          </div>
        </div>
        <div className="flex items-center gap-1 w-full">
          <Calendar className="h-3 w-3" />
          <span>{formatDate(material.publishedAt)}</span>
        </div>
      </CardFooter>
    </Card>
  )
}
