import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { getVisibleCategories } from "@/lib/data"

export function CategoryGrid() {
  const categories = getVisibleCategories()

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-semibold tracking-tight">Shop by category</h2>
          <p className="mt-2 text-muted-foreground">Everything you need to train, recover and stay well.</p>
        </div>
        <Link href="/products" className="hidden shrink-0 text-sm font-medium text-primary hover:underline sm:block">
          View all products
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/products?category=${c.slug}`}
            className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary"
          >
            <div className="flex items-start justify-between">
              <span className="text-3xl" aria-hidden>{c.icon}</span>
              <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary" />
            </div>
            <div className="mt-8">
              <h3 className="font-medium leading-snug">{c.name}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{c.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
