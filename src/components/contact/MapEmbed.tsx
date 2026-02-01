export default function MapEmbed() {
  return (
    <div className="h-[400px] w-full overflow-hidden rounded-xl border">
      <iframe
        title="Ubicación del local"
        src="https://www.google.com/maps?q=Rio%20Cuarto%20Cordoba&output=embed"
        className="h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}
