"use client"

import useSWR from "swr"
import { useMemo, useState } from "react"
import ProductCard, { type Product } from "./product-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function ProductsList() {
  const { data, error, isLoading } = useSWR<Product[]>("/api/products", fetcher)
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<string>("All")
  const [sortAsc, setSortAsc] = useState<boolean>(true)

  const categories = useMemo(() => {
    if (!data) return ["All"]
    return ["All", ...Array.from(new Set(data.map((p) => p.category)))]
  }, [data])

  const filtered = useMemo(() => {
    if (!data) return []
    const q = query.trim().toLowerCase()
    const result = data.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      const matchesCategory = category === "All" || p.category === category
      return matchesQuery && matchesCategory
    })
    result.sort((a, b) => (sortAsc ? a.price - b.price : b.price - a.price))
    return result
  }, [data, query, category, sortAsc])

  if (error) {
    return <div className="text-destructive">Failed to load products.</div>
  }

  return (
    <section aria-label="Products list" className="flex flex-col gap-6">
      {/* Controls */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex w-full items-center gap-2 md:max-w-md">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category filter */}
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-sm">Category:</span>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <Button
                  key={c}
                  size="sm"
                  variant={c === category ? "default" : "secondary"}
                  onClick={() => setCategory(c)}
                  aria-pressed={c === category}
                >
                  {c}
                </Button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-sm">Sort:</span>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={sortAsc ? "default" : "secondary"}
                onClick={() => setSortAsc(true)}
                aria-pressed={sortAsc}
              >
                Price ↑
              </Button>
              <Button
                size="sm"
                variant={!sortAsc ? "default" : "secondary"}
                onClick={() => setSortAsc(false)}
                aria-pressed={!sortAsc}
              >
                Price ↓
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-muted h-64 w-full animate-pulse rounded-md" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-muted-foreground">No products found.</div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <li key={p.id} className="list-none">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
