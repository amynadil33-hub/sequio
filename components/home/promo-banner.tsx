import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { activeHomePromotion } from "@/lib/data"

export function PromoBanner() {
  if (!activeHomePromotion) return null

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="relative overflow-hidden rounded-2xl border border-border">
        <Image
          src="/images/promo-banner.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/30" />
        <div className="relative flex flex-col gap-4 p-8 sm:p-12 lg:max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/80">
            Limited time
          </p>
          <h2 className="text-balance font-serif text-3xl font-semibold text-primary-foreground sm:text-4xl">
            {activeHomePromotion.title}
          </h2>
          <p className="text-pretty text-primary-foreground/90">{activeHomePromotion.description}</p>
          <div>
            <Button asChild size="lg" variant="secondary" className="gap-2">
              <Link href="/deals">
                Shop the deals
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
