import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Instagram,
} from "lucide-react"

const WHATSAPP = "5493510000000"
const PHONE = "351 000 0000"
const EMAIL = "contacto@fastfood.com"
const ADDRESS = "Av. Siempre Viva 742, Río Cuarto, Córdoba"
const INSTAGRAM = "https://instagram.com/fastfood"

export default function ContactInfo() {
  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">
        Estamos para ayudarte. Contactanos o vení a visitarnos.
      </p>

      <ul className="space-y-4">
        <li className="flex items-center gap-3">
          <MapPin />
          <span>{ADDRESS}</span>
        </li>

        <li className="flex items-center gap-3">
          <Phone />
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="hover:underline"
          >
            {PHONE}
          </a>
        </li>

        <li className="flex items-center gap-3">
          <MessageCircle />
          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            className="text-green-600 hover:underline"
          >
            WhatsApp
          </a>
        </li>

        <li className="flex items-center gap-3">
          <Mail />
          <a
            href={`mailto:${EMAIL}`}
            className="hover:underline"
          >
            {EMAIL}
          </a>
        </li>

        <li className="flex items-center gap-3">
          <Instagram />
          <a
            href={INSTAGRAM}
            target="_blank"
            className="hover:underline"
          >
            Instagram
          </a>
        </li>
      </ul>
    </div>
  )
}
