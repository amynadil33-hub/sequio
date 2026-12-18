"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2, MessageCircle, ShoppingBag } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetDescription,
} from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { useCart, buildWhatsAppMessage } from "@/lib/cart-context"
import { formatPrice, whatsappLink } from "@/lib/format"

export function CartDrawer() {
  const {
    items,
    isOpen,
    close,
    removeItem,
    updateQuantity,
    subtotal,
    hasOnRequest,
    totalItems,
  } = useCart()

  const message = buildWhatsAppMessage(items, subtotal)

  return (
    <Sheet open={isOpen} onOpenChange={(o) => (o ? null : close())}>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-serif text-xl">Your Enquiry List</SheetTitle>
          <SheetDescription>
            Add items, then send us your list on WhatsApp for pricing, availability
            and delivery.
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="rounded-full bg-muted p-4">
              <ShoppingBag className="size-7 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">
              Your enquiry list is empty.
            </p>
            <Button asChild variant="outline" onClick={close}>
              <Link href="/products">Browse products</Link>
            </Button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-4">
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li key={item.slug} className="flex gap-3">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-md border border-border bg-muted">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={close}
                      className="line-clamp-2 text-sm font-medium hover:text-primary"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {item.priceOnRequest ? "Price on request" : formatPrice(item.unitPrice)}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-md border border-border">
                        <button
                          onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                          className="grid size-7 place-items-center text-muted-foreground hover:text-foreground"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                          className="grid size-7 place-items-center text-muted-foreground hover:text-foreground"
                          aria-label="Increase quantity"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.slug)}
                        className="text-muted-foreground hover:text-destructive"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {items.length > 0 && (
          <SheetFooter>
            <Separator />
            <div className="flex items-center justify-between py-1 text-sm">
              <span className="text-muted-foreground">
                Estimated subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})
              </span>
              <span className="font-serif text-lg font-semibold">{formatPrice(subtotal)}</span>
            </div>
            {hasOnRequest && (
              <p className="text-xs text-muted-foreground">
                Some items are priced on request and are not included in the subtotal.
              </p>
            )}
            <Button asChild size="lg" className="w-full gap-2 bg-[#25D366] text-white hover:bg-[#1eb257]">
              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-5" />
                Send Enquiry on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" className="w-full" onClick={close}>
              <Link href="/checkout">Review &amp; request quote</Link>
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}
