"use client"

import { ShoppingCart } from "lucide-react"
import { useCartStore } from "@/store/cart.store"
import { Button } from "@/components/ui/button"

export default function CartButton() {
  const items = useCartStore((s) => s.items)

  const totalQty = items.reduce((acc, i) => acc + i.quantity, 0)

  if (totalQty === 0) return null

  return (
    <Button
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full p-0 shadow-lg"
    >
      <ShoppingCart />
      <span className="sr-only">Carrito</span>
    </Button>
  )
}
