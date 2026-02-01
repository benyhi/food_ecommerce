"use client"

import { useState, useMemo, useEffect } from "react"
import Image from "next/image"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Minus, Plus, Check } from "lucide-react"
import { Product, CartItem } from "@/types"
import { useCartStore } from "@/store/cart.store"
import { toast } from "sonner"

type SelectedOptions = Record<string, string[]>

type Props = {
  product: Product
  mode?: "add" | "edit"
  initialItem?: CartItem
  onSaveEdit?: (item: CartItem) => void
  children?: React.ReactNode
}

function buildDefaultSelection(product: Product): SelectedOptions {
  const result: SelectedOptions = {}
  ;(product.optionGroups ?? []).forEach((group) => {
    const minRequired = Math.max(group.min ?? 0, group.required ? 1 : 0)
    const defaults = group.options.slice(0, minRequired)
    result[group.id] = defaults.map((opt) => opt.id)
  })
  return result
}

export default function ProductModal({
  product,
  mode = "add",
  initialItem,
  onSaveEdit,
  children,
}: Props) {
  const addItem = useCartStore((s) => s.addItem)

  const [open, setOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [selectedOptions, setSelectedOptions] = useState<SelectedOptions>(
    () => buildDefaultSelection(product)
  )

  useEffect(() => {
    setSelectedOptions(buildDefaultSelection(product))
    setQuantity(1)
  }, [product])

  useEffect(() => {
    if (mode === "edit" && initialItem) {
      setQuantity(initialItem.quantity)
      const defaults = buildDefaultSelection(product)
      const fromItem: SelectedOptions = {}
      initialItem.optionGroups.forEach((group) => {
        fromItem[group.id] = group.options.map((opt) => opt.id)
      })
      setSelectedOptions({ ...defaults, ...fromItem })
    }
  }, [mode, initialItem, product])

  const unitPrice = useMemo(() => {
    const base = product.basePrice
    const optionsTotal = (product.optionGroups ?? []).reduce((acc, group) => {
      const selectedIds = selectedOptions[group.id] ?? []
      const subtotal = group.options
        .filter((opt) => selectedIds.includes(opt.id))
        .reduce((sum, opt) => sum + opt.price, 0)
      return acc + subtotal
    }, 0)
    return base + optionsTotal
  }, [product, selectedOptions])

  const totalPrice = unitPrice * quantity

  const toggleOption = (groupId: string, optionId: string, max: number, min: number) => {
    setSelectedOptions((prev) => {
      const current = prev[groupId] ?? []
      const exists = current.includes(optionId)

      if (exists) {
        const minRequired = Math.max(min, 0)
        if (current.length <= minRequired) {
          toast.warning(`Debes mantener al menos ${minRequired} en ${product.optionGroups?.find((g) => g.id === groupId)?.name ?? "este grupo"}`)
          return prev
        }
        return { ...prev, [groupId]: current.filter((id) => id !== optionId) }
      }

      if (max > 0 && current.length >= max) {
        toast.warning(`Puedes elegir hasta ${max} en ${product.optionGroups?.find((g) => g.id === groupId)?.name ?? "este grupo"}`)
        return prev
      }

      return { ...prev, [groupId]: [...current, optionId] }
    })
  }

  const validateSelection = (): boolean => {
    for (const group of product.optionGroups ?? []) {
      const selected = selectedOptions[group.id] ?? []
      const minRequired = Math.max(group.min ?? 0, group.required ? 1 : 0)
      if (selected.length < minRequired) {
        toast.error(`Selecciona al menos ${minRequired} opción(es) en ${group.name}`)
        return false
      }
    }
    return true
  }

  const buildOptionGroupsForCart = (): CartItem["optionGroups"] =>
    (product.optionGroups ?? [])
      .map((group) => {
        const selectedIds = selectedOptions[group.id] ?? []
        const opts = group.options.filter((opt) => selectedIds.includes(opt.id))
        return {
          id: group.id,
          name: group.name,
          options: opts.map((opt) => ({
            id: opt.id,
            name: opt.name,
            price: opt.price,
          })),
        }
      })
      .filter((group) => group.options.length > 0)

  const handleAdd = () => {
    if (!validateSelection()) return

    const item: CartItem = {
      id: product.id,
      name: product.name,
      basePrice: product.basePrice,
      quantity,
      optionGroups: buildOptionGroupsForCart(),
      unitPrice,
      totalPrice,
      meta: {},
    }

    addItem(item)
    toast.success("Agregado al carrito")
    close()
  }

  const handleEdit = () => {
    if (!initialItem || !onSaveEdit) return
    if (!validateSelection()) return

    const updated: CartItem = {
      ...initialItem,
      quantity,
      optionGroups: buildOptionGroupsForCart(),
      unitPrice,
      totalPrice,
    }

    onSaveEdit(updated)
    toast.success("Producto actualizado")
    close()
  }

  const close = () => {
    setOpen(false)
    setQuantity(1)
    setSelectedOptions(buildDefaultSelection(product))
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children ?? <Button>Ver / Personalizar</Button>}
      </DialogTrigger>

      <DialogContent className="max-w-md p-0 flex flex-col max-h-[100dvh] sm:max-h-[90vh]">
        <DialogHeader className="sr-only">
          <DialogTitle>{product.name}</DialogTitle>
        </DialogHeader>

        <div className="shrink-0">
          <div className="relative">
            <div className="relative h-52 w-full">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
              <h2 className="text-xl font-bold">{product.name}</h2>
              <p className="text-lg font-semibold">
                ${product.basePrice.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-6 p-4">
          {(product.optionGroups ?? []).length > 0 ? (
            product.optionGroups?.map((group) => {
              const selected = selectedOptions[group.id] ?? []
              const max = group.max ?? 0
              const min = Math.max(group.min ?? 0, group.required ? 1 : 0)
              return (
                <section key={group.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">{group.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {group.required ? "Obligatorio" : "Opcional"} · Min {min} · {max > 0 ? `Max ${max}` : "Sin límite"}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {selected.length} seleccionada(s)
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.options.map((opt) => {
                      const isSelected = selected.includes(opt.id)
                      const maxReached = !isSelected && max > 0 && selected.length >= max
                      return (
                        <button
                          key={opt.id}
                          onClick={() => toggleOption(group.id, opt.id, max, min)}
                          disabled={maxReached}
                          className={`rounded-full border px-4 py-2 text-sm transition ${
                            isSelected ? "bg-primary text-white" : "bg-background"
                          } ${maxReached ? "opacity-60" : ""}`}
                        >
                          <span className="flex items-center gap-2">
                            {isSelected ? <Check size={14} /> : null}
                            <span>{opt.name}</span>
                            {opt.price ? <span>+${opt.price}</span> : null}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </section>
              )
            })
          ) : null}

          <section className="rounded-lg border p-3">
            <div className="flex items-center justify-between">
              <span className="font-medium">Cantidad</span>

              <div className="flex items-center gap-2">
                <button
                  className="rounded-full border px-3 py-1"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus size={14} />
                </button>
                <span className="w-6 text-center">{quantity}</span>
                <button
                  className="rounded-full border px-3 py-1"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className="mt-3 flex justify-between text-sm text-muted-foreground">
              <span>Precio unitario</span>
              <span>${unitPrice.toLocaleString()}</span>
            </div>

            <div className="mt-1 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>${totalPrice.toLocaleString()}</span>
            </div>
          </section>

          <div className="sticky bottom-0 bg-background p-4 border-t">
            <Button
              onClick={mode === "edit" ? handleEdit : handleAdd}
              className="w-full h-12 text-base"
            >
              {mode === "edit" ? "Guardar cambios" : "Agregar al carrito"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
