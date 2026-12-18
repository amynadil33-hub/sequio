import Image from "next/image"
import Link from "next/link"
import { redirect } from "next/navigation"
import { isAuthenticated, logout } from "@/lib/admin-auth"
import {
  getAllPricedProducts,
  getVisibleCategories,
  promotions,
  siteSettings,
} from "@/lib/data"
import { formatPrice } from "@/lib/format"
import { Button } from "@/components/ui/button"

export default async function AdminDashboardPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin/login")
  }

  const products = getAllPricedProducts()
  const categories = getVisibleCategories()
  const inStock = products.filter((p) => p.inStock).length
  const onSale = products.filter((p) => p.effectivePrice < p.price).length
  const activePromos = promotions.filter((p) => p.active).length

  const stats = [
    { label: "Products", value: products.length },
    { label: "Categories", value: categories.length },
    { label: "In stock", value: inStock },
    { label: "On sale", value: onSale },
    { label: "Active promotions", value: activePromos },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Image src="/sequoia-logo.png" alt="Sequoia Holdings" width={48} height={48} className="rounded-full" />
          <div>
            <h1 className="font-serif text-2xl text-foreground">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Catalogue overview for {siteSettings.companyName}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline">
            <Link href="/" target="_blank">
              View storefront
            </Link>
          </Button>
          <form action={logout}>
            <Button type="submit" variant="ghost">
              Sign out
            </Button>
          </form>
        </div>
      </header>

      <section className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-5">
            <p className="text-3xl font-semibold text-foreground">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </section>

      <section className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="font-serif text-lg text-foreground">Products</h2>
          <p className="text-sm text-muted-foreground">
            Read-only preview. Connect Supabase to enable editing.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-6 py-3 font-medium">Product</th>
                <th className="px-6 py-3 font-medium">Category</th>
                <th className="px-6 py-3 font-medium">Brand</th>
                <th className="px-6 py-3 font-medium">Price</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const category = categories.find((c) => c.slug === p.category)
                return (
                  <tr key={p.slug} className="border-b border-border/60 last:border-0">
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 overflow-hidden rounded-md bg-muted">
                          <Image src={p.image || "/placeholder.svg"} alt="" fill className="object-cover" sizes="40px" />
                        </div>
                        <span className="font-medium text-foreground">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-muted-foreground">{category?.name ?? p.category}</td>
                    <td className="px-6 py-3 text-muted-foreground">{p.brand}</td>
                    <td className="px-6 py-3">
                      {p.effectivePrice < p.price ? (
                        <span className="flex flex-col">
                          <span className="font-medium text-foreground">{formatPrice(p.effectivePrice)}</span>
                          <span className="text-xs text-muted-foreground line-through">{formatPrice(p.price)}</span>
                        </span>
                      ) : (
                        <span className="font-medium text-foreground">{formatPrice(p.price)}</span>
                      )}
                    </td>
                    <td className="px-6 py-3">
                      <span
                        className={
                          p.inStock
                            ? "inline-flex rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
                            : "inline-flex rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                        }
                      >
                        {p.inStock ? "In stock" : "Out of stock"}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
