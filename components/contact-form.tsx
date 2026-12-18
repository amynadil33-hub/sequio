"use client"

import { useState } from "react"
import { MessageCircle, Send } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { siteSettings } from "@/lib/data"

const topics = [
  "Product enquiry",
  "Business / bulk quote",
  "After-sales service",
  "Delivery question",
  "Other",
]

export function ContactForm() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [topic, setTopic] = useState(topics[0])
  const [message, setMessage] = useState("")

  const sendToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) {
      toast.error("Please add your name and a message.")
      return
    }
    const text = [
      `Hello ${siteSettings.companyName},`,
      "",
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : "",
      `Topic: ${topic}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n")
    const url = `https://wa.me/${siteSettings.whatsapp}?text=${encodeURIComponent(text)}`
    window.open(url, "_blank", "noopener,noreferrer")
    toast.success("Opening WhatsApp with your message...")
  }

  return (
    <form onSubmit={sendToWhatsApp} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">Phone / WhatsApp</Label>
          <Input
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+960 ..."
            inputMode="tel"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label>Topic</Label>
        <Select value={topic} onValueChange={setTopic}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {topics.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
          rows={5}
          required
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" size="lg" className="gap-2">
          <MessageCircle className="size-4" />
          Send via WhatsApp
        </Button>
        <Button
          type="button"
          size="lg"
          variant="outline"
          className="gap-2"
          onClick={() => {
            window.location.href = `mailto:${siteSettings.email}?subject=${encodeURIComponent(
              topic,
            )}&body=${encodeURIComponent(message)}`
          }}
        >
          <Send className="size-4" />
          Email us instead
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        Your enquiry opens in WhatsApp so our team can reply quickly. We typically respond within business hours:{" "}
        {siteSettings.openingHours}.
      </p>
    </form>
  )
}
