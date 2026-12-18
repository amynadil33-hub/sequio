import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Package, Wrench, Truck, Users } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { siteSettings } from "@/lib/data"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Sequoia Holdings imports and supplies fitness, exercise and wellness equipment for people and businesses across the Maldives.",
}

const values = [
  { icon: Package, title: "Curated Imports", description: "Hand-picked equipment from trusted global brands, chosen for Maldivian homes and businesses." },
  { icon: Truck, title: "Island-wide Delivery", description: "Reliable delivery to Malé, the Greater Malé area and islands across the country." },
  { icon: Wrench, title: "Local After-Care", description: "Installation, servicing and spare parts handled locally — no long waits." },
  { icon: Users, title: "People & Business", description: "From apartment home-gyms to resorts, studios and offices, we equip every kind of space." },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sequoia Holdings"
        title="Equipping the Maldives to move"
        description="We import and supply fitness, exercise, wellness and related equipment for people and businesses living and operating across the Maldives."
      />

      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/lifestyle-gym.png"
              alt="A well-equipped fitness space"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="font-serif text-3xl font-semibold tracking-tight">Who we are</h2>
            <p className="leading-relaxed text-muted-foreground">
              Sequoia Holdings is a Maldivian supplier of fitness and wellness equipment. We bring premium cardio,
              strength and recovery products from leading manufacturers to homes, gyms, resorts and offices — backed
              by genuine warranties and local support.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Whether you are setting up a single treadmill at home or outfitting a full commercial gym, our team
              helps you choose the right equipment, arranges delivery to your island, and takes care of it long after
              the sale.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/products">Browse equipment</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Talk to our team</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="rounded-xl border border-border bg-card p-6">
              <div className="grid size-11 place-items-center rounded-lg bg-primary/10 text-primary">
                <v.icon className="size-5" />
              </div>
              <h3 className="mt-4 font-semibold">{v.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-14 text-center">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">Visit or call us</h2>
          <p className="max-w-xl text-muted-foreground">
            {siteSettings.address} · {siteSettings.openingHours}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <a href={`tel:${siteSettings.phoneRaw}`}>Call {siteSettings.phone}</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`https://wa.me/${siteSettings.whatsapp}`} target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
