export type ProductOption = {
  id: string
  name: string
  price: number
}

export type ProductOptionGroup = {
  id: string
  name: string
  required: boolean
  min: number
  max: number
  options: ProductOption[]
}

export type Product = {
  id: string
  name: string
  basePrice: number
  category: string
  image: string
  optionGroups?: ProductOptionGroup[]
}

export type CartOptionSelection = {
  id: string
  name: string
  price: number
}

export type CartOptionGroup = {
  id: string
  name: string
  options: CartOptionSelection[]
}

export type CartItem = {
  id: string
  name: string
  basePrice: number
  quantity: number
  optionGroups: CartOptionGroup[]
  unitPrice: number
  totalPrice: number
  meta?: Record<string, any>
}

