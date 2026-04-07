import Link from 'next/link'

interface PricingCardProps {
  model: string
  title: string
  price: string
  period?: string
  features: string[]
  cta: string
  ctaHref: string
  theme: 'dark' | 'red' | 'taupe'
  featured?: boolean
}

export default function PricingCard({
  model,
  title,
  price,
  period,
  features,
  cta,
  ctaHref,
  theme,
  featured = false,
}: PricingCardProps) {
  const isDark = theme === 'dark'
  const isRed = theme === 'red'
  const isTaupe = theme === 'taupe'

  const headerBg = isDark ? 'var(--black)' : isRed ? 'var(--red)' : 'var(--taupe)'
  const cardBg = 'var(--taupe-light)'
  const headerText = isDark || isRed ? 'white' : 'var(--black)'

  return (
    <div
      className="overflow-hidden border"
      style={{
        borderColor: featured ? 'var(--red)' : 'var(--border)',
        borderWidth: featured ? '2px' : '0.5px',
      }}
    >
      {/* Header */}
      <div className="p-6" style={{ backgroundColor: headerBg }}>
        <span
          className="eyebrow block mb-3"
          style={{ color: isDark || isRed ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)' }}
        >
          MODEL {model}
        </span>
        <h3
          className="text-xl font-bold uppercase"
          style={{ color: headerText }}
        >
          {title}
        </h3>
        <div className="mt-4">
          <span
            className="font-mono font-bold"
            style={{
              fontSize: '48px',
              lineHeight: 1,
              color: isRed ? 'white' : 'var(--red)',
            }}
          >
            {price}
          </span>
          {period && (
            <span
              className="font-mono text-xs ml-2"
              style={{ color: isDark || isRed ? 'rgba(255,255,255,0.5)' : 'var(--muted)' }}
            >
              {period}
            </span>
          )}
        </div>
      </div>

      {/* Features */}
      <div className="p-6" style={{ backgroundColor: cardBg }}>
        <ul className="space-y-3 mb-8">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-3 text-sm" style={{ color: 'var(--black)' }}>
              <span style={{ color: 'var(--red)', fontSize: '10px', marginTop: '3px' }}>→</span>
              <span style={{ fontSize: '13px' }}>{f}</span>
            </li>
          ))}
        </ul>
        <Link
          href={ctaHref}
          className="block w-full text-center py-3 font-semibold text-sm uppercase tracking-widest transition-colors"
          style={{
            backgroundColor: featured ? 'var(--red)' : 'var(--black)',
            color: 'white',
            fontSize: '11px',
            letterSpacing: '1.5px',
          }}
        >
          {cta}
        </Link>
      </div>
    </div>
  )
}
