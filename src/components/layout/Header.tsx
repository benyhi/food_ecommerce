import Link from "next/link"

export default function Header() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold">
          FastFood 🍔
        </Link>

        <nav className="flex gap-4 text-sm">
          <Link href="/">Menú</Link>
          <Link href="/contacto">Contacto</Link>
        </nav>
      </div>
    </header>
  )
}
