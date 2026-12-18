import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRight } from "lucide-react"

import { ProductDetail } from "@/components/products/product-detail"
import { RelatedProducts } from "@/components/products/related-products"
import {
  getProductBySlug,
  getCategoryBySlug,
  withPricing,
  products,
} from "@/lib/data"

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return { title: "Product not found" }
  return {
    title: product.name,
    description: product.shortDescription,
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const category = getCategoryBySlug(product.category)
  const priced = withPricing(product)

  return (
    <>
      <nav className="border-b border-border bg-card" aria-label="Breadcrumb">
        <div className="mx-auto flex max-w-7xl items-center gap-1.5 px-4 py-3 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="size-3.5" />
          <Link href="/products" className="hover:text-foreground">Products</Link>
          {category && (
            <>
              <ChevronRight className="size-3.5" />
              <Link href={`/products?category=${category.slug}`} className="hover:text-foreground">
                {category.name}
              </Link>
            </>
          )}
          <ChevronRight className="size-3.5" />
          <span className="line-clamp-1 text-foreground">{product.name}</span>
        </div>
      </nav>

      <ProductDetail product={priced} />
      <RelatedProducts product={product} />
    </>
  )
}
