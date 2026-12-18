import { siteSettings } from "@/lib/data"

export function BrandStrip() {
  return (
    <section className="border-y border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Trusted brands we supply
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {siteSettings.brands.map((brand) => (
            <span
              key={brand}
              className="font-serif text-xl font-semibold text-foreground/50 transition-colors hover:text-foreground"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
