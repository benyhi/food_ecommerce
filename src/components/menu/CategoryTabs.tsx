"use client"

import { useEffect, useState } from "react"
import { products } from "@/lib/data"
import { groupByCategory } from "@/lib/utils"
import ProductCard from "./ProductCard"
import MenuSkeleton from "./MenuSkeleton"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

export default function CategoryTabs() {
  const [loading, setLoading] = useState(true)


  //SIMULA UNA CARGA
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  const grouped = groupByCategory(products)
  const categories = Object.keys(grouped)
  const [value, setValue] = useState(categories[0])

  return (
    <Tabs value={value} onValueChange={setValue} className="w-full">
      <TabsList className="mb-8 flex flex-wrap gap-2 bg-transparent">
        {categories.map((category) => (
          <TabsTrigger
            key={category}
            value={category}
            className="rounded-full px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-white"
          >
            {category}
          </TabsTrigger>
        ))}
      </TabsList>

      {categories.map((category) => (
        <TabsContent key={category} value={category}>
          {loading ? (
            <MenuSkeleton />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
              {grouped[category].map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          )}
        </TabsContent>
      ))}
    </Tabs>
  )
}
