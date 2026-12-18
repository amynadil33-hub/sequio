import type { Metadata } from "next"
import Link from "next/link"
import { Wrench, Package, ShieldCheck, Truck, Cog, LifeBuoy } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { afterCareServices, siteSettings } from "@/lib/data"

export const metadata: Metadata = {
  title: "After-Sales Service",
  description:
    "Installation, maintenance, repair, spare parts and warranty support for fitness equipment across the Maldives.",
}

const icons = [Package, Cog, Wrench, LifeBuoy, ShieldCheck, Truck]

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="After-Care"
        title="Support that lasts beyond the sale"
        description="We keep your equipment running. From first installation to spare parts years later, our local team has you covered across the Maldives."
      />

      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {afterCareServices.map((service, i) => {
            const Icon = icons[i % icons.length]
            return (
              <div key={service.title} className="rounded-xl border border-border bg-card p-6">
                <div className="grid size-11 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{service.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-14 grid gap-8 rounded-2xl border border-border bg-card p-8 lg:grid-cols-2 lg:p-12">
          <div className="flex flex-col gap-4">
            <h2 className="font-serif text-3xl font-semibold tracking-tight">How service requests work</h2>
            <p className="leading-relaxed text-muted-foreground">
              Getting help is simple. Send us your equipment details and we will arrange the rest.
            </p>
          </div>
          <ol className="flex flex-col gap-5">
            {[
              "Message us on WhatsApp or call with your equipment model and issue.",
              "We diagnose remotely or schedule a technician visit.",
              "We quote any parts or labour needed before proceeding.",
              "Your equipment is serviced, repaired or replaced under warranty.",
            ].map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <span className="pt-1 leading-relaxed text-muted-foreground">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">Need service now?</h2>
          <p className="max-w-xl opacity-90">
            Our team is ready to help with installation, maintenance and repairs.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="secondary">
              <a href={`https://wa.me/${siteSettings.whatsapp}`} target="_blank" rel="noopener noreferrer">
                Request service on WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <Link href="/contact">Contact form</Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
