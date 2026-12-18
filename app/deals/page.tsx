import type { Metadata } from "next"
import Link from "next/link"

import { PageHeader } from "@/components/page-header"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { getDealProducts, promotions, siteSettings } from "@/lib/data"

export const metadata: Metadata = {
  title: "Offers & Deals",
  description:
    "Current promotions, payday sales and clearance offers on fitness equipment across the Maldives.",
}

export default function DealsPage() {
  const deals = getDealProducts()
  const activePromos = promotions.filter((p) => p.active)

  return (
    <>
      <PageHeader
        eyebrow="Limited Time"
        title="Offers & Deals"
        description="Save on premium fitness and wellness equipment. Prices in MVR, delivered across the Maldives."
      />

      <div className="mx-auto max-w-7xl px-4 py-10">
        {activePromos.length > 0 && (
          <div className="mb-8 flex flex-col gap-4">
            {activePromos.map((promo) => (
              <div
                key={promo.id}
                className="flex flex-col items-start justify-between gap-3 rounded-xl border border-primary/20 bg-primary/5 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">{promo.type}</p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold">{promo.title}</h2>
                  <p className="text-sm text-muted-foreground">
                    Up to {promo.discountPercent}% off selected equipment.
                  </p>
                </div>
                <span className="rounded-full bg-primary px-4 py-2 text-lg font-semibold text-primary-foreground">
                  -{promo.discountPercent}%
                </span>
              </div>
            ))}
          </div>
        )}

        {deals.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {deals.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 py-16 text-center">
            <p className="font-serif text-2xl">No active deals right now</p>
            <p className="max-w-md text-muted-foreground">
              Follow us or contact our team to hear about upcoming payday sales, Ramadan and Eid offers.
            </p>
            <Button asChild>
              <Link href="/products">Browse all equipment</Link>
            </Button>
          </div>
        )}

        <div className="mt-12 rounded-2xl border border-border bg-card p-8 text-center">
          <h2 className="font-serif text-2xl font-semibold">Buying for a gym, resort or office?</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            We offer trade pricing and bulk quotations for businesses across the Maldives. Talk to our team for a
            tailored package.
          </p>
          <Button asChild size="lg" className="mt-5">
            <a href={`https://wa.me/${siteSettings.whatsapp}`} target="_blank" rel="noopener noreferrer">
              Request a business quote
            </a>
          </Button>
        </div>
      </div>
    </>
  )
}
