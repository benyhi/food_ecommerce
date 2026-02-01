import CategoryTabs from "@/components/menu/CategoryTabs"

export default function HomePage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold">
        Nuestro menú 🍔
      </h1>
    
      <CategoryTabs />
      
    </section>
  )
}