"use client"

import Image from "next/image"
import Link from "next/link"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/format"
import type { PricedProduct } from "@/lib/data"

export function ProductCard({ product }: { product: PricedProduct }) {
  const { addItem } = useCart()

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg">
      <Link href={`/products/${product.slug}`} className="relative block aspect-square overflow-hidden bg-muted">
        <Image
          src={product.images[0] || "/placeholder.svg"}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.promotion && (
            <Badge className="bg-primary text-primary-foreground">-{product.promotion.discountPercent}%</Badge>
          )}
          {product.newArrival && !product.promotion && (
            <Badge className="bg-accent text-accent-foreground">New</Badge>
          )}
          {product.bestSeller && !product.promotion && !product.newArrival && (
            <Badge variant="secondary">Best Seller</Badge>
          )}
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 grid place-items-center bg-background/60">
            <Badge variant="outline" className="bg-background">Out of stock</Badge>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{product.brand}</p>
        <Link href={`/products/${product.slug}`} className="mt-1">
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug hover:text-primary">{product.name}</h3>
        </Link>

        <div className="mt-3 flex items-end gap-2">
          {product.priceOnRequest ? (
            <span className="font-serif text-base font-semibold">Price on request</span>
          ) : (
            <>
              <span className="font-serif text-lg font-semibold text-foreground">{formatPrice(product.effectivePrice)}</span>
              {(product.promotion || product.comparePrice) && (
                <span className="mb-0.5 text-xs text-muted-foreground line-through">
                  {formatPrice(product.comparePrice ?? product.price)}
                </span>
              )}
            </>
          )}
        </div>

        <Button
          size="sm"
          className="mt-4 w-full gap-1.5"
          disabled={!product.inStock}
          onClick={() =>
            addItem({
              slug: product.slug,
              name: product.name,
              image: product.images[0],
              unitPrice: product.effectivePrice,
              priceOnRequest: product.priceOnRequest,
            })
          }
        >
          <Plus className="size-4" />
          Add to enquiry
        </Button>
      </div>
    </div>
  )
}
