import Link from "next/link"
import Image from "next/image"
import { Mail, MapPin, Phone, Clock, Share2, Camera, Play } from "lucide-react"

import { getVisibleCategories, siteSettings } from "@/lib/data"

export function SiteFooter() {
  const categories = getVisibleCategories().slice(0, 8)

  return (
    <footer className="mt-20 border-t border-border bg-card text-card-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <Image src={siteSettings.logo || "/placeholder.svg"} alt={siteSettings.companyName} width={44} height={44} className="size-11" />
              <span className="font-serif text-lg font-semibold">Sequoia Holdings</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Importing and supplying fitness, exercise and wellness equipment for
              homes, gyms, offices and resorts across the Maldives.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a href={siteSettings.social.facebook} aria-label="Facebook" className="rounded-full bg-muted p-2 text-foreground/70 transition-colors hover:bg-primary hover:text-primary-foreground">
                <Share2 className="size-4" />
              </a>
              <a href={siteSettings.social.instagram} aria-label="Instagram" className="rounded-full bg-muted p-2 text-foreground/70 transition-colors hover:bg-primary hover:text-primary-foreground">
                <Camera className="size-4" />
              </a>
              <a href={siteSettings.social.youtube} aria-label="YouTube" className="rounded-full bg-muted p-2 text-foreground/70 transition-colors hover:bg-primary hover:text-primary-foreground">
                <Play className="size-4" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide">Shop</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/products?category=${c.slug}`} className="text-muted-foreground transition-colors hover:text-primary">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary">After-Sales Service</Link></li>
              <li><Link href="/deals" className="text-muted-foreground hover:text-primary">Offers &amp; Deals</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-primary">FAQ &amp; Delivery</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide">Get in Touch</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-muted-foreground">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                {siteSettings.address}
              </li>
              <li>
                <a href={`tel:${siteSettings.phoneRaw}`} className="flex items-start gap-2.5 text-muted-foreground hover:text-primary">
                  <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
                  {siteSettings.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteSettings.email}`} className="flex items-start gap-2.5 text-muted-foreground hover:text-primary">
                  <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                  {siteSettings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-muted-foreground">
                <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                {siteSettings.openingHours}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {siteSettings.companyName}. All rights reserved.</p>
          <p>Prices in Maldivian Rufiyaa (MVR). Delivery across the Maldives.</p>
        </div>
      </div>
    </footer>
  )
}
