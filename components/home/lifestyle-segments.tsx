import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { lifestyleSegments } from "@/lib/data"

export function LifestyleSegments() {
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">Solutions for every space</h2>
          <p className="mt-2 text-muted-foreground">
            From apartment corners to resort wellness centres, we help you specify and
            equip the right setup.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {lifestyleSegments.map((seg) => (
            <Link
              key={seg.title}
              href={seg.href}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-border"
            >
              <Image
                src={seg.image || "/placeholder.svg"}
                alt={seg.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-serif text-xl font-semibold text-white">{seg.title}</h3>
                <p className="mt-1 text-sm text-white/80">{seg.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-white">
                  Explore
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
