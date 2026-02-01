"use client"

import { Minus, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/store/cart.store"

type Props = {
  index: number
  name: string
  unitPrice: number
  quantity: number
  totalPrice?: number
}

export default function CartItem({
  index,
  name,
  unitPrice,
  quantity,
  totalPrice = unitPrice * quantity,
}: Props) {
  const increase = useCartStore((s) => s.increase)
  const decrease = useCartStore((s) => s.decrease)
  const removeItem = useCartStore((s) => s.removeItem)

  return (
    <div className="flex items-center justify-between border-b pb-3">
      <div>
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold">{name}</h4>

            <div className="text-sm text-muted-foreground">
              {quantity} × ${unitPrice.toLocaleString()}
            </div>
          </div>

        </div>

        <div className="mt-2 flex items-center gap-2">
          <Button
            size="icon"
            variant="outline"
            onClick={() => decrease(index)}
          >
            <Minus size={14} />
          </Button>

          <span className="w-6 text-center">{quantity}</span>

          <Button
            size="icon"
            variant="outline"
            onClick={() => increase(index)}
          >
            <Plus size={14} />
          </Button>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2">
        <p className="font-semibold">
          ${totalPrice.toLocaleString()}
        </p>

        <Button
          size="icon"
          variant="ghost"
          onClick={() => removeItem(index)}
        >
          <Trash2 size={16} className="text-destructive" />
        </Button>
      </div>
    </div>
  )
}
