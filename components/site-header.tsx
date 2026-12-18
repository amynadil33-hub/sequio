"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, Phone, Search, ShoppingBag } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { useCart } from "@/lib/cart-context"
import { getVisibleCategories, siteSettings } from "@/lib/data"

const mainNav = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Deals", href: "/deals" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const { totalItems, open } = useCart()
  const categories = getVisibleCategories()
  const [menuOpen, setMenuOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top utility bar */}
      <div className="hidden bg-primary text-primary-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs">
          <p className="font-medium">{siteSettings.tagline}</p>
          <div className="flex items-center gap-6">
            <a href={`tel:${siteSettings.phoneRaw}`} className="flex items-center gap-1.5 hover:opacity-80">
              <Phone className="size-3.5" />
              {siteSettings.phone}
            </a>
            <span className="opacity-90">{siteSettings.openingHours}</span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          {/* Mobile menu */}
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80">
              <div className="flex items-center gap-2 p-4">
                <Image src={siteSettings.logo || "/placeholder.svg"} alt={siteSettings.companyName} width={40} height={40} />
                <span className="font-serif text-lg font-semibold">{siteSettings.companyName}</span>
              </div>
              <nav className="flex flex-col gap-1 px-2">
                {mainNav.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-2 px-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Categories
                </p>
                <div className="flex flex-col">
                  {categories.map((c) => (
                    <SheetClose asChild key={c.slug}>
                      <Link
                        href={`/products?category=${c.slug}`}
                        className="rounded-md px-3 py-2 text-sm hover:bg-muted"
                      >
                        {c.name}
                      </Link>
                    </SheetClose>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src={siteSettings.logo || "/placeholder.svg"}
              alt={siteSettings.companyName}
              width={44}
              height={44}
              className="size-11"
            />
            <span className="hidden font-serif text-xl font-semibold tracking-tight text-foreground sm:block">
              Sequoia <span className="text-primary">Holdings</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="mx-auto hidden items-center gap-1 md:flex">
            {mainNav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary",
                    active ? "text-primary" : "text-foreground/80",
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Actions */}
          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <Button asChild variant="ghost" size="icon" aria-label="Search products">
              <Link href="/products">
                <Search className="size-5" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={open}
              aria-label="Open enquiry list"
            >
              <ShoppingBag className="size-5" />
              {totalItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {totalItems}
                </span>
              )}
            </Button>
          </div>
        </div>

        {/* Category strip */}
        <div className="hidden border-t border-border/60 bg-muted/40 md:block">
          <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/products?category=${c.slug}`}
                className="whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium text-foreground/70 transition-colors hover:bg-primary/10 hover:text-primary"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
