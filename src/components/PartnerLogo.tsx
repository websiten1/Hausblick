interface PartnerLogoProps {
  name: string
  products: string
  light?: boolean
}

export default function PartnerLogo({ name, products, light = false }: PartnerLogoProps) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className="font-bold uppercase"
        style={{
          fontSize: '24px',
          letterSpacing: '-0.5px',
          color: light ? 'rgba(255,255,255,0.9)' : 'var(--black)',
          fontFamily: 'var(--font-sans)',
        }}
      >
        {name}
      </div>
      <span
        className="font-mono"
        style={{
          fontSize: '8px',
          letterSpacing: '2px',
          color: light ? 'rgba(255,255,255,0.35)' : 'var(--muted)',
        }}
      >
        {products}
      </span>
    </div>
  )
}
