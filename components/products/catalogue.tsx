"use client"

import { useMemo, useState } from "react"
import { Search, SlidersHorizontal, X } from "lucide-react"

import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import type { Category, PricedProduct } from "@/lib/data"

type SortKey = "featured" | "price-asc" | "price-desc" | "name"

export function Catalogue({
  products,
  categories,
  brands,
  initialCategory,
}: {
  products: PricedProduct[]
  categories: Category[]
  brands: string[]
  initialCategory?: string
}) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<string>(initialCategory ?? "all")
  const [brand, setBrand] = useState<string>("all")
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sort, setSort] = useState<SortKey>("featured")

  const filtered = useMemo(() => {
    let list = products.slice()

    if (category !== "all") list = list.filter((p) => p.category === category)
    if (brand !== "all") list = list.filter((p) => p.brand === brand)
    if (inStockOnly) list = list.filter((p) => p.inStock)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.model.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q),
      )
    }

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.effectivePrice - b.effectivePrice)
        break
      case "price-desc":
        list.sort((a, b) => b.effectivePrice - a.effectivePrice)
        break
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        list.sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))
    }

    return list
  }, [products, category, brand, inStockOnly, query, sort])

  const activeFilterCount =
    (category !== "all" ? 1 : 0) + (brand !== "all" ? 1 : 0) + (inStockOnly ? 1 : 0)

  const clearAll = () => {
    setCategory("all")
    setBrand("all")
    setInStockOnly(false)
    setQuery("")
  }

  const filterControls = (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label>Category</Label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger>
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <Label>Brand</Label>
        <Select value={brand} onValueChange={setBrand}>
          <SelectTrigger>
            <SelectValue placeholder="All brands" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All brands</SelectItem>
            {brands.map((b) => (
              <SelectItem key={b} value={b}>
                {b}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <label className="flex cursor-pointer items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="size-4 rounded border-input accent-primary"
        />
        In stock only
      </label>

      {activeFilterCount > 0 && (
        <Button variant="ghost" size="sm" onClick={clearAll} className="justify-start gap-2 px-0 text-muted-foreground">
          <X className="size-4" />
          Clear filters
        </Button>
      )}
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-col gap-6 lg:flex-row">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 rounded-xl border border-border bg-card p-5">
            <h2 className="mb-4 font-medium">Filters</h2>
            {filterControls}
          </div>
        </aside>

        <div className="flex-1">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search equipment..."
                className="pl-9"
              />
            </div>

            <div className="flex items-center gap-2">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 lg:hidden">
                    <SlidersHorizontal className="size-4" />
                    Filters
                    {activeFilterCount > 0 && (
                      <span className="ml-1 rounded-full bg-primary px-1.5 text-xs text-primary-foreground">
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">{filterControls}</div>
                </SheetContent>
              </Sheet>

              <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
                <SelectTrigger className="w-[170px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="name">Name: A to Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
          </p>

          {filtered.length > 0 ? (
            <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          ) : (
            <div className="mt-16 flex flex-col items-center gap-3 text-center">
              <p className="font-serif text-xl">No products match your filters</p>
              <p className="text-sm text-muted-foreground">Try adjusting your search or clearing filters.</p>
              <Button variant="outline" size="sm" onClick={clearAll}>
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
