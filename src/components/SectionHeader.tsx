interface SectionHeaderProps {
  eyebrow: string
  title: string
  emphasis?: string
  light?: boolean
  centered?: boolean
}

export default function SectionHeader({
  eyebrow,
  title,
  emphasis,
  light = false,
  centered = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <div className={`flex items-center gap-3 mb-4 ${centered ? 'justify-center' : ''}`}>
        <div className="w-7 h-px bg-red" />
        <span
          className="eyebrow"
          style={{ color: 'var(--red)' }}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className="text-3xl font-bold uppercase leading-none tracking-tight"
        style={{
          fontSize: 'clamp(28px, 4vw, 48px)',
          letterSpacing: '-1px',
          color: light ? 'var(--white)' : 'var(--black)',
        }}
      >
        {title}{' '}
        {emphasis && <span style={{ color: 'var(--red)' }}>{emphasis}</span>}
      </h2>
    </div>
  )
}
