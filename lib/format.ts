import { siteSettings } from "@/lib/data"

export function formatPrice(amount: number) {
  return `${siteSettings.currency} ${amount.toLocaleString("en-US")}`
}

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteSettings.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
