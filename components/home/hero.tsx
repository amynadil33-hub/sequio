import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Truck, ShieldCheck, Headphones } from "lucide-react"

import { Button } from "@/components/ui/button"
import { siteSettings } from "@/lib/data"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-card">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:py-20">
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            Fitness &amp; Wellness · Maldives
          </p>
          <h1 className="mt-5 text-balance font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Build a stronger, healthier Maldives
          </h1>
          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            {siteSettings.companyName} imports and supplies premium treadmills, rowing
            machines, spin bikes, strength and recovery equipment for homes, gyms,
            offices and resorts — with island-wide delivery and after-sales support.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="gap-2">
              <Link href="/products">
                Shop Equipment
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/services">Business &amp; Resort Solutions</Link>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6">
            {[
              { icon: Truck, label: "Island-wide delivery" },
              { icon: ShieldCheck, label: "Warranty & genuine parts" },
              { icon: Headphones, label: "Expert after-sales" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col gap-1.5">
                <Icon className="size-5 text-primary" />
                <span className="text-xs font-medium text-foreground/80">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-xl">
            <Image
              src="/images/hero-home-gym.png"
              alt="Modern home gym with premium fitness equipment"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 hidden rounded-xl border border-border bg-background p-4 shadow-lg sm:block">
            <p className="font-serif text-2xl font-semibold text-primary">200+</p>
            <p className="text-xs text-muted-foreground">products imported &amp; supported</p>
          </div>
        </div>
      </div>
    </section>
  )
}
