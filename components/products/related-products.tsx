import { ProductCard } from "@/components/product-card"
import { getRelatedProducts, withPricing, type Product } from "@/lib/data"

export function RelatedProducts({ product }: { product: Product }) {
  const related = getRelatedProducts(product).map(withPricing)
  if (related.length === 0) return null

  return (
    <section className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="font-serif text-2xl font-semibold tracking-tight">You may also like</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
