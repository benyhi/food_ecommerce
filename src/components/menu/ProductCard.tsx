"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Product } from "@/types"
import ProductModal from "./ProductModal"

type Props = {
  product: Product
}

export default function ProductCard({ product }: Props) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative rounded-xl border bg-card p-4 shadow-sm transition hover:shadow-md"
    >
      <div className="relative mb-3 h-40 w-full overflow-hidden rounded-lg">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition group-hover:scale-105"
        />
      </div>

      <h3 className="text-lg font-semibold">{product.name}</h3>

      <div className="mt-2 flex items-center justify-between">
        <span className="text-lg font-bold text-primary">
          ${product.basePrice.toLocaleString()}
        </span>

        <ProductModal product={product} />
      </div>
    </motion.div>

  )
}
