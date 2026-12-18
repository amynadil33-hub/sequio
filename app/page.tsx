import { Hero } from "@/components/home/hero"
import { BrandStrip } from "@/components/home/brand-strip"
import { CategoryGrid } from "@/components/home/category-grid"
import { FeaturedProducts } from "@/components/home/featured-products"
import { PromoBanner } from "@/components/home/promo-banner"
import { LifestyleSegments } from "@/components/home/lifestyle-segments"
import { getFeaturedProducts, getBestSellers } from "@/lib/data"

export default function HomePage() {
  const featured = getFeaturedProducts()
  const bestSellers = getBestSellers()

  return (
    <>
      <Hero />
      <BrandStrip />
      <CategoryGrid />
      <FeaturedProducts
        title="New & featured"
        subtitle="The latest imports our customers are training with."
        products={featured}
        viewAllHref="/products"
      />
      <PromoBanner />
      <LifestyleSegments />
      <FeaturedProducts
        title="Best sellers"
        subtitle="Proven favourites for homes and gyms across the Maldives."
        products={bestSellers}
        viewAllHref="/products"
      />
    </>
  )
}
