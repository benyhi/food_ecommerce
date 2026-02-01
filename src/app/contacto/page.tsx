import ContactInfo from "@/components/contact/ContactInfo"
import MapEmbed from "@/components/contact/MapEmbed"

export const metadata = {
  title: "Contacto | FastFood",
}

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold">
        Contacto
      </h1>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <MapEmbed />
        <ContactInfo />
      </div>
    </section>
  )
}
