import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { Product } from "@/types"

export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs))
}

export function groupByCategory(products: Product[]) {
  return products.reduce<Record<string, Product[]>>((acc, product) => {
    acc[product.category] = acc[product.category] || []
    acc[product.category].push(product)
    return acc
  }, {})
}
