import { MessageCircle } from "lucide-react"
import { whatsappLink } from "@/lib/format"

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hello Sequoia Holdings, I have a question about your fitness equipment.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
    >
      <MessageCircle className="size-5" />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  )
}
