import Link from "next/link"

import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import type { PricedProduct } from "@/lib/data"

export function FeaturedProducts({
  title,
  subtitle,
  products,
  viewAllHref,
}: {
  title: string
  subtitle?: string
  products: PricedProduct[]
  viewAllHref?: string
}) {
  if (products.length === 0) return null

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-semibold tracking-tight">{title}</h2>
          {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}
        </div>
        {viewAllHref && (
          <Button asChild variant="ghost" className="hidden shrink-0 sm:inline-flex">
            <Link href={viewAllHref}>View all</Link>
          </Button>
        )}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  )
}
