interface FeatureCardProps {
  num: string
  title: string
  desc: string
  theme: 'dark' | 'light' | 'red'
}

const ICONS: Record<string, string> = {
  '01': '📐',
  '02': '🛋️',
  '03': '✅',
  '04': '🎨',
  '05': '📦',
  '06': '🔔',
}

export default function FeatureCard({ num, title, desc, theme }: FeatureCardProps) {
  const isDark = theme === 'dark'
  const isRed = theme === 'red'

  const bg = isDark ? 'var(--black)' : isRed ? 'var(--red)' : 'var(--taupe-light)'
  const textPrimary = isDark || isRed ? 'white' : 'var(--black)'
  const textSecondary = isDark
    ? 'rgba(255,255,255,0.45)'
    : isRed
    ? 'rgba(255,255,255,0.7)'
    : 'var(--muted)'
  const numColor = isDark || isRed ? 'var(--taupe)' : 'var(--red)'

  return (
    <div
      className="relative p-8 overflow-hidden"
      style={{ backgroundColor: bg, minHeight: '260px' }}
    >
      {/* Ghost icon */}
      <div
        className="absolute top-4 right-4 text-7xl select-none pointer-events-none"
        style={{ opacity: 0.06 }}
      >
        {ICONS[num]}
      </div>

      {/* Feature number tag */}
      <div className="flex items-center gap-2 mb-5">
        <span
          className="font-mono text-xs font-bold"
          style={{ letterSpacing: '1.5px', color: numColor }}
        >
          {num}
        </span>
        <div className="flex-1 border-t border-dashed" style={{ borderColor: numColor, opacity: 0.3 }} />
      </div>

      <h3
        className="text-sm font-bold uppercase mb-3 leading-tight"
        style={{ color: textPrimary, letterSpacing: '0.5px' }}
      >
        {title}
      </h3>
      <p className="text-xs leading-relaxed" style={{ fontSize: '11.5px', color: textSecondary }}>
        {desc}
      </p>
    </div>
  )
}
