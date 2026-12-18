import type { Metadata } from "next"
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { ContactForm } from "@/components/contact-form"
import { siteSettings } from "@/lib/data"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Sequoia Holdings for product enquiries, business quotes and after-sales service across the Maldives.",
}

export default function ContactPage() {
  const details = [
    { icon: Phone, label: "Phone", value: siteSettings.phone, href: `tel:${siteSettings.phoneRaw}` },
    { icon: MessageCircle, label: "WhatsApp", value: siteSettings.phone, href: `https://wa.me/${siteSettings.whatsapp}` },
    { icon: Mail, label: "Email", value: siteSettings.email, href: `mailto:${siteSettings.email}` },
    { icon: MapPin, label: "Address", value: siteSettings.address },
    { icon: Clock, label: "Hours", value: siteSettings.openingHours },
  ]

  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact Sequoia Holdings"
        description="Product enquiries, business quotations or after-sales service — our team is here to help."
      />

      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-2xl font-semibold">Reach us directly</h2>
            <ul className="flex flex-col gap-4">
              {details.map((d) => (
                <li key={d.label} className="flex items-start gap-4">
                  <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <d.icon className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{d.label}</p>
                    {d.href ? (
                      <a
                        href={d.href}
                        target={d.href.startsWith("http") ? "_blank" : undefined}
                        rel={d.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="font-medium hover:text-primary"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <p className="font-medium">{d.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="overflow-hidden rounded-xl border border-border">
              <iframe
                title="Sequoia Holdings location"
                src="https://www.google.com/maps?q=Male,Maldives&output=embed"
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold">Send us a message</h2>
            <p className="mt-1 mb-6 text-sm text-muted-foreground">
              Fill in the form and we&apos;ll continue the conversation on WhatsApp.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  )
}
