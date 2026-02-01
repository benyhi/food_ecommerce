"use client"

import { MessageCircle } from "lucide-react"

export default function WhatsAppFloating() {
  return (
    <a
      href="https://wa.me/5493510000000"
      target="_blank"
      className="fixed bottom-24 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700"
    >
      <MessageCircle />
    </a>
  )
}
