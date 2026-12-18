import type { Metadata } from "next"
import Link from "next/link"

import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { siteSettings } from "@/lib/data"

export const metadata: Metadata = {
  title: "FAQ & Delivery",
  description:
    "Frequently asked questions about ordering, delivery, payment and after-sales service for fitness equipment in the Maldives.",
}

const faqs = [
  {
    q: "How do I place an order?",
    a: "Browse the catalogue, add items to your enquiry list, and send it to us on WhatsApp. Our team confirms availability, final pricing and delivery, then arranges payment.",
  },
  {
    q: "Do you deliver to the islands?",
    a: "Yes. We deliver across Malé, the Greater Malé area and to islands throughout the Maldives. Delivery cost and time depend on your location and the equipment size — we confirm this before you pay.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept bank transfer and other locally available methods. Payment details are shared once your order and delivery are confirmed.",
  },
  {
    q: "Are prices in MVR or USD?",
    a: "Prices shown on the site are in Maldivian Rufiyaa (MVR). For business and bulk orders we can quote in USD on request.",
  },
  {
    q: "Do you install the equipment?",
    a: "Yes. We offer professional installation and assembly for larger equipment such as treadmills, ellipticals and multi-station machines.",
  },
  {
    q: "Is there a warranty?",
    a: "Equipment comes with manufacturer warranties, and we handle warranty claims locally so you don't have to deal with overseas suppliers. Warranty length varies by product.",
  },
  {
    q: "Can you supply gyms, resorts and offices?",
    a: "Absolutely. We supply and equip commercial gyms, resort fitness centres, studios and office wellness rooms, with trade pricing for bulk orders.",
  },
  {
    q: "Do you sell spare parts?",
    a: "Yes, we stock and source genuine spare parts and accessories for the equipment we supply.",
  },
]

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Help Centre"
        title="FAQ & Delivery"
        description="Everything you need to know about ordering, delivery, payment and support in the Maldives."
      />

      <div className="mx-auto max-w-3xl px-4 py-14">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left text-base font-medium">{faq.q}</AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 rounded-2xl border border-border bg-card p-8 text-center">
          <h2 className="font-serif text-2xl font-semibold">Still have a question?</h2>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">
            Our team is happy to help with anything about products, delivery or service.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <a href={`https://wa.me/${siteSettings.whatsapp}`} target="_blank" rel="noopener noreferrer">
                Ask on WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
