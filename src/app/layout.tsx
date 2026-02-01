import "./globals.css"
import { Inter } from "next/font/google"
import { Toaster } from "sonner"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import CartSheet from "@/components/cart/CartSheet"

export const metadata = {
  title: "FastFood Next Pro",
  description: "Ecommerce moderno para comida rápida",
}

const inter = Inter({ subsets: ["latin"] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`bg-background text-foreground ${inter.className}`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CartSheet />
        <Toaster richColors position="top-right"/>
      </body>
    </html>
  )
}
