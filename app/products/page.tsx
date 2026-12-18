import type { Metadata } from "next"

import { PageHeader } from "@/components/page-header"
import { Catalogue } from "@/components/products/catalogue"
import {
  getAllPricedProducts,
  getVisibleCategories,
  getCategoryBySlug,
  siteSettings,
} from "@/lib/data"

export const metadata: Metadata = {
  title: "Shop Equipment",
  description:
    "Browse treadmills, rowing machines, spin bikes, strength and recovery equipment supplied across the Maldives.",
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const products = getAllPricedProducts()
  const categories = getVisibleCategories()
  const brands = Array.from(new Set(products.map((p) => p.brand))).sort()

  const activeCategory = category ? getCategoryBySlug(category) : undefined

  return (
    <>
      <PageHeader
        eyebrow={siteSettings.tagline}
        title={activeCategory ? activeCategory.name : "Shop Equipment"}
        description={
          activeCategory
            ? activeCategory.description
            : "Premium fitness, exercise and wellness equipment — imported and supported locally in the Maldives."
        }
      />
      <Catalogue
        products={products}
        categories={categories}
        brands={brands}
        initialCategory={activeCategory?.slug}
      />
    </>
  )
}
