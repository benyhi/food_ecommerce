import { CartItem } from "@/types"

export function buildWhatsAppMessage(items: CartItem[], total: number) {
  const lines = items.map((i) => {
    const itemTotal = i.totalPrice ?? i.unitPrice * i.quantity
    const header = `• ${i.quantity} x ${i.name} - $${itemTotal.toLocaleString()}`

    const options = (i.optionGroups ?? []).flatMap((group) =>
      group.options.map((opt) =>
        `   · ${group.name}: ${opt.name}${opt.price ? ` (+$${opt.price})` : ""}`
      )
    )

    return [header, ...options].join("\n")
  })

  return encodeURIComponent(
    `Hola! 👋 Quiero hacer el siguiente pedido:\n\n` +
      lines.join("\n") +
      `\n\nTotal: $${total.toLocaleString()}`
  )
}
