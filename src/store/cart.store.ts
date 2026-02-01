// src/store/cart.store.ts
import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartItem } from "@/types"

function calcUnitPriceFromParts(item: Partial<CartItem>): number {
  const base = item.basePrice ?? 0
  const optionsTotal = (item.optionGroups ?? []).reduce((acc, group) => {
    const groupTotal = (group.options ?? []).reduce(
      (groupAcc, opt) => groupAcc + (opt.price ?? 0),
      0
    )
    return acc + groupTotal
  }, 0)
  return base + optionsTotal
}

function normalizeOptionGroups(
  groups?: CartItem["optionGroups"] | null
): CartItem["optionGroups"] {
  return (groups ?? []).map((group) => ({
    id: group?.id ?? "",
    name: group?.name ?? "",
    options:
      group?.options?.map((opt) => ({
        id: opt.id,
        name: opt.name,
        price: opt.price ?? 0,
      })) ?? [],
  }))
}

function serializeOptionGroups(groups: CartItem["optionGroups"]): string {
  return groups
    .map((group) => {
      const opts = [...(group.options ?? [])]
        .map((opt) => `${opt.id}:${opt.price}`)
        .sort()
        .join("|")
      return `${group.id}=[${opts}]`
    })
    .sort()
    .join(";")
}

type CartState = {
  items: CartItem[]
  addItem: (item: Partial<CartItem> & { quantity?: number }) => void
  increase: (index: number) => void
  decrease: (index: number) => void
  removeItem: (index: number) => void
  updateItem: (index: number, updatedItem: CartItem) => void
  clear: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (incoming) =>
        set((state) => {
          // normalizar incoming
          const incomingQty = incoming.quantity ?? 1
          const unitPrice =
            incoming.unitPrice ??
            (incoming.totalPrice && incomingQty
              ? Math.round(incoming.totalPrice / incomingQty)
              : calcUnitPriceFromParts(incoming))

          const totalPrice = unitPrice * incomingQty

          const normalizedGroups = normalizeOptionGroups(
            incoming.optionGroups ?? []
          )

          const item: CartItem = {
            id: incoming.id!,
            name: incoming.name ?? "Producto",
            basePrice: incoming.basePrice ?? 0,
            quantity: incomingQty,
            optionGroups: normalizedGroups,
            unitPrice,
            totalPrice,
            meta: incoming.meta ?? {},
          }

          // mergeamos cuando el mismo producto tiene las mismas opciones seleccionadas
          const matchIndex = state.items.findIndex((i) => {
            if (i.id !== item.id) return false
            const a = serializeOptionGroups(i.optionGroups || [])
            const b = serializeOptionGroups(item.optionGroups || [])
            return a === b
          })

          if (matchIndex > -1) {
            const items = [...state.items]
            const existing = items[matchIndex]
            const newQty = existing.quantity + item.quantity
            items[matchIndex] = {
              ...existing,
              quantity: newQty,
              // unitPrice se mantiene como el que ya existía (assumimos igual config)
              totalPrice: Math.round(existing.unitPrice * newQty),
            }
            return { items }
          }

          return { items: [...state.items, item] }
        }),

      increase: (idx) =>
        set((state) => {
          const items = [...state.items]
          if (!items[idx]) return { items }
          const it = items[idx]
          const newQty = it.quantity + 1
          items[idx] = {
            ...it,
            quantity: newQty,
            totalPrice: Math.round(it.unitPrice * newQty),
          }
          return { items }
        }),

      decrease: (idx) =>
        set((state) => {
          const items = [...state.items]
          if (!items[idx]) return { items }
          const it = items[idx]
          const newQty = it.quantity - 1
          if (newQty <= 0) {
            items.splice(idx, 1)
          } else {
            items[idx] = {
              ...it,
              quantity: newQty,
              totalPrice: Math.round(it.unitPrice * newQty),
            }
          }
          return { items }
        }),

      removeItem: (idx) =>
        set((state) => ({
          items: state.items.filter((_, i) => i !== idx),
        })),

      updateItem: (idx, updatedItem) =>
        set((state) => {
          const items = [...state.items]
          if (!items[idx]) return { items }
          items[idx] = updatedItem
          return { items }
        }),

      clear: () => set({ items: [] }),
    }),
    {
      name: "fastfood-cart",
      /**
       * Normalizamos items al rehidratar para migrar datos viejos
       * onRehydrateStorage recibe un callback que se ejecuta cuando se rehidrata
       */
      onRehydrateStorage: () => (state) => {
        if (!state) return
        if (!state.items || !Array.isArray(state.items)) return
        // Normalizamos cada item: aseguramos unitPrice y totalPrice coherente.
        state.items = state.items.map((it: any) => {
          const qty = it.quantity ?? 1
          const unit =
            it.unitPrice ??
            (it.totalPrice && qty
              ? Math.round(it.totalPrice / qty)
              : calcUnitPriceFromParts(it))
          return {
            ...it,
            unitPrice: unit,
            totalPrice: Math.round(unit * qty),
            quantity: qty,
            optionGroups: normalizeOptionGroups(it.optionGroups ?? []),
            basePrice: it.basePrice ?? 0,
            meta: it.meta ?? {},
          }
        })
      },
    }
  )
)
