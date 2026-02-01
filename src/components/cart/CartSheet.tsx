"use client"

import { ShoppingCart, Edit } from "lucide-react"
import { useCartStore } from "@/store/cart.store"
import { useHydrated } from "@/hooks/useHydrated"
import { products } from "@/lib/data"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import CartItem from "./CartItem"
import WhatsAppButton from "./WhatsAppButton"
import ProductModal from "../menu/ProductModal"

export default function CartSheet() {
  const hydrated = useHydrated()
  const items = useCartStore((s) => s.items)
  const clear = useCartStore((s) => s.clear)
  const updateItem = useCartStore((s) => s.updateItem)

  if (!hydrated || items.length === 0) return null

  const handleEditItem = (index: number, updatedItem: any) => {
    updateItem(index, updatedItem)
  }

  const total = items.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0)

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full p-0 shadow-lg"
        >
          <ShoppingCart />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-full sm:max-w-md p-4">
        <SheetHeader>
          <SheetTitle>Tu pedido</SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-4">
          {items.map((item, index) => {
            const hasOptions =
              item.optionGroups && item.optionGroups.some((g) => g.options.length > 0)
            const originalProduct = products.find((p) => p.id === item.id)

            return (
              <div key={`${item.id}-${index}`} className="border-b pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CartItem
                      index={index}
                      name={item.name}
                      unitPrice={item.unitPrice}
                      quantity={item.quantity}
                      totalPrice={item.totalPrice}
                    />
                  </div>

                  {originalProduct && (
                    <ProductModal
                      product={originalProduct}
                      mode="edit"
                      initialItem={item}
                      onSaveEdit={(updatedItem) => handleEditItem(index, updatedItem)}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-2 p-2"
                      >
                        <Edit size={16} />
                      </Button>
                    </ProductModal>
                  )}
                </div>

                {hasOptions && (
                  <Accordion type="single" collapsible className="mt-2">
                    <AccordionItem value="mods">
                      <AccordionTrigger className="text-sm">
                        Ver personalización
                      </AccordionTrigger>

                      <AccordionContent>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          {item.optionGroups?.map((group) => (
                            <div key={group.id}>
                              <p className="font-medium text-foreground">{group.name}</p>
                              <ul className="ml-2 space-y-1">
                                {group.options.map((opt) => (
                                  <li key={opt.id}>
                                    • {opt.name}
                                    {opt.price ? ` (+$${opt.price})` : ""}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-6 border-t pt-4">
          <Button
            variant="ghost"
            className="mb-2 w-full text-sm"
            onClick={clear}
          >
            Vaciar carrito
          </Button>

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>${total.toLocaleString()}</span>
          </div>

          <Button className="mt-4 w-full">
            Finalizar pedido
          </Button>

          <WhatsAppButton />
        </div>
      </SheetContent>
    </Sheet>
  )
}
