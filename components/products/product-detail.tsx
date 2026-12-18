"use client"

import { useState } from "react"
import Image from "next/image"
import { Minus, Plus, ShoppingBag, MessageCircle, Check, Truck, ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/format"
import { siteSettings, type PricedProduct } from "@/lib/data"

export function ProductDetail({ product }: { product: PricedProduct }) {
  const { addItem, open } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)

  const handleAdd = () => {
    addItem(
      {
        slug: product.slug,
        name: product.name,
        image: product.images[0],
        unitPrice: product.effectivePrice,
        priceOnRequest: product.priceOnRequest,
      },
      quantity,
    )
  }

  const directWhatsApp = () => {
    const msg =
      `Hello ${siteSettings.companyName}, I'm interested in the ${product.name}` +
      ` (${product.sku}) × ${quantity}.` +
      (product.priceOnRequest ? " Please advise on price and availability." : " Please advise on availability and delivery.")
    const url = `https://wa.me/${siteSettings.whatsapp}?text=${encodeURIComponent(msg)}`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src={product.images[activeImage] || "/placeholder.svg"}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {product.promotion && (
              <Badge className="absolute left-4 top-4 bg-primary text-primary-foreground">
                {product.promotion.type} · -{product.promotion.discountPercent}%
              </Badge>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(i)}
                  className={`relative size-20 overflow-hidden rounded-lg border-2 transition-colors ${
                    i === activeImage ? "border-primary" : "border-border"
                  }`}
                  aria-label={`View image ${i + 1}`}
                >
                  <Image src={img || "/placeholder.svg"} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primary">{product.brand}</p>
          <h1 className="mt-1 text-balance font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Model {product.model} · SKU {product.sku}
          </p>

          <div className="mt-5 flex items-end gap-3">
            {product.priceOnRequest ? (
              <span className="font-serif text-2xl font-semibold">Price on request</span>
            ) : (
              <>
                <span className="font-serif text-3xl font-semibold">{formatPrice(product.effectivePrice)}</span>
                {(product.promotion || product.comparePrice) && (
                  <span className="mb-1 text-muted-foreground line-through">
                    {formatPrice(product.comparePrice ?? product.price)}
                  </span>
                )}
                {product.savings > 0 && (
                  <Badge variant="secondary" className="mb-1">Save {formatPrice(product.savings)}</Badge>
                )}
              </>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm">
            {product.inStock ? (
              <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                <Check className="size-4" /> In stock
              </span>
            ) : (
              <span className="font-medium text-muted-foreground">Currently out of stock — enquire for restock</span>
            )}
          </div>

          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">{product.shortDescription}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-lg border border-border">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="grid size-11 place-items-center text-muted-foreground hover:text-foreground"
                aria-label="Decrease quantity"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-10 text-center font-medium tabular-nums">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="grid size-11 place-items-center text-muted-foreground hover:text-foreground"
                aria-label="Increase quantity"
              >
                <Plus className="size-4" />
              </button>
            </div>

            <Button size="lg" className="flex-1 gap-2" onClick={handleAdd}>
              <ShoppingBag className="size-4" />
              Add to enquiry
            </Button>
          </div>

          <Button size="lg" variant="outline" className="mt-3 w-full gap-2" onClick={directWhatsApp}>
            <MessageCircle className="size-4" />
            Enquire on WhatsApp
          </Button>

          <button
            onClick={open}
            className="mt-3 w-full text-center text-sm text-muted-foreground hover:text-foreground"
          >
            View enquiry list
          </button>

          <div className="mt-6 grid gap-3 rounded-xl border border-border bg-card p-4 text-sm">
            <div className="flex items-start gap-3">
              <Truck className="mt-0.5 size-4 shrink-0 text-primary" />
              <span className="text-muted-foreground">{siteSettings.defaultDelivery}</span>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
              <span className="text-muted-foreground">{product.warranty || siteSettings.defaultWarranty}</span>
            </div>
          </div>

          <Accordion type="single" collapsible defaultValue="description" className="mt-6">
            <AccordionItem value="description">
              <AccordionTrigger>Description</AccordionTrigger>
              <AccordionContent>
                <p className="leading-relaxed text-muted-foreground">{product.description}</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="specs">
              <AccordionTrigger>Specifications</AccordionTrigger>
              <AccordionContent>
                <dl className="divide-y divide-border">
                  {product.specifications.map((spec) => (
                    <div key={spec.label} className="flex justify-between gap-4 py-2 text-sm">
                      <dt className="text-muted-foreground">{spec.label}</dt>
                      <dd className="text-right font-medium">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="delivery">
              <AccordionTrigger>Delivery &amp; Support</AccordionTrigger>
              <AccordionContent>
                <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                  <li>{siteSettings.delivery.male}</li>
                  <li>{siteSettings.delivery.hulhumale}</li>
                  <li>{siteSettings.delivery.island}</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  )
}
