"use client"

import * as React from "react"
import { siteSettings } from "@/lib/data"

export type CartItem = {
  slug: string
  name: string
  image: string
  unitPrice: number
  priceOnRequest?: boolean
  quantity: number
}

type CartState = {
  items: CartItem[]
  isOpen: boolean
}

type CartContextValue = CartState & {
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void
  removeItem: (slug: string) => void
  updateQuantity: (slug: string, quantity: number) => void
  clear: () => void
  open: () => void
  close: () => void
  toggle: () => void
  totalItems: number
  subtotal: number
  hasOnRequest: boolean
}

const CartContext = React.createContext<CartContextValue | null>(null)

const STORAGE_KEY = "sequoia-enquiry-list"

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([])
  const [isOpen, setIsOpen] = React.useState(false)
  const [hydrated, setHydrated] = React.useState(false)

  // Persist the enquiry list locally so it survives refreshes. This is UI
  // convenience only — the actual order is placed via WhatsApp/enquiry.
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) setItems(JSON.parse(raw))
    } catch {
      // ignore malformed storage
    }
    setHydrated(true)
  }, [])

  React.useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore quota errors
    }
  }, [items, hydrated])

  const addItem = React.useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.slug === item.slug)
        if (existing) {
          return prev.map((i) =>
            i.slug === item.slug ? { ...i, quantity: i.quantity + quantity } : i,
          )
        }
        return [...prev, { ...item, quantity }]
      })
      setIsOpen(true)
    },
    [],
  )

  const removeItem = React.useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug))
  }, [])

  const updateQuantity = React.useCallback((slug: string, quantity: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.slug === slug ? { ...i, quantity: Math.max(0, quantity) } : i))
        .filter((i) => i.quantity > 0),
    )
  }, [])

  const clear = React.useCallback(() => setItems([]), [])
  const open = React.useCallback(() => setIsOpen(true), [])
  const close = React.useCallback(() => setIsOpen(false), [])
  const toggle = React.useCallback(() => setIsOpen((o) => !o), [])

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = items.reduce(
    (sum, i) => sum + (i.priceOnRequest ? 0 : i.unitPrice * i.quantity),
    0,
  )
  const hasOnRequest = items.some((i) => i.priceOnRequest)

  const value: CartContextValue = {
    items,
    isOpen,
    addItem,
    removeItem,
    updateQuantity,
    clear,
    open,
    close,
    toggle,
    totalItems,
    subtotal,
    hasOnRequest,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = React.useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within a CartProvider")
  return ctx
}

// Build a WhatsApp enquiry message from the current cart.
export function buildWhatsAppMessage(items: CartItem[], subtotal: number) {
  const lines = [
    `Hello ${siteSettings.companyName}, I would like to enquire about the following:`,
    "",
    ...items.map(
      (i) =>
        `• ${i.name} × ${i.quantity}` +
        (i.priceOnRequest
          ? " (price on request)"
          : ` — ${siteSettings.currency} ${(i.unitPrice * i.quantity).toLocaleString()}`),
    ),
    "",
    subtotal > 0
      ? `Estimated subtotal: ${siteSettings.currency} ${subtotal.toLocaleString()}`
      : "",
    "Please advise on availability, delivery and payment. Thank you!",
  ].filter(Boolean)
  return lines.join("\n")
}
