"use client"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  rating?: number
}

type Props = {
  product: Product
  className?: string
}

export default function ProductCard({ product, className }: Props) {
  return (
    <Card className={cn("bg-card text-card-foreground overflow-hidden", className)}>
      <CardHeader className="gap-2">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-muted">
          {/* Using a placeholder image per v0 guidelines */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image || "/placeholder.svg?height=240&width=320&query=product image"}
            alt={product.name}
            className="h-full w-full object-cover"
            crossOrigin="anonymous"
          />
        </div>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-balance text-lg leading-tight">{product.name}</CardTitle>
            <CardDescription className="mt-1 line-clamp-2">{product.description}</CardDescription>
          </div>
          <Badge variant="secondary" aria-label={`Category ${product.category}`}>
            {product.category}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-primary text-xl font-semibold">${product.price.toFixed(2)}</span>
          {product.rating ? (
            <span className="text-muted-foreground text-sm" aria-label={`Rating ${product.rating} out of 5`}>
              {"★".repeat(Math.round(product.rating))} <span className="sr-only">out of 5</span>
            </span>
          ) : null}
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <Button className="w-full" aria-label={`Add ${product.name} to cart`}>
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  )
}
