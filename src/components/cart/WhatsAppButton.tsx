"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/store/cart.store"
import { buildWhatsAppMessage } from "@/lib/whatsapp"

const PHONE_NUMBER = "5493580000000"

export default function WhatsAppButton() {
  const items = useCartStore((s) => s.items)

  const total = items.reduce(
    (acc, i) => acc + i.unitPrice * i.quantity,
    0
  )

  const handleClick = () => {
    const message = buildWhatsAppMessage(items, total)
    const url = `https://wa.me/${PHONE_NUMBER}?text=${message}`
    window.open(url, "_blank")
  }

  if (items.length === 0) return null

  return (
    <Button
      onClick={handleClick}
      className="mt-4 w-full bg-green-600 hover:bg-green-700"
    >
      <MessageCircle className="mr-2 h-4 w-4" />
      Pedir por WhatsApp
    </Button>
  )
}
