import { Suspense } from "react"
// If your project doesn't have a Spinner component yet, we’ll provide a minimal fallback below.
import ProductsList from "@/components/products-list"

export const dynamic = "force-dynamic"

export default function ProductsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10">
      <header className="mb-6">
        <h1 className="text-pretty text-3xl font-semibold tracking-tight">Products</h1>
        <p className="text-muted-foreground mt-1">
          Browse our latest items. Use search and quick filters to narrow down your choices.
        </p>
      </header>

      <Suspense fallback={<div className="text-muted-foreground">Loading...</div>}>
        <ProductsList />
      </Suspense>
    </main>
  )
}
