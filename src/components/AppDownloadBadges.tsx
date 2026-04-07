import { Smartphone } from 'lucide-react'

interface AppDownloadBadgesProps {
  light?: boolean
  size?: 'sm' | 'md'
}

export default function AppDownloadBadges({ light = false, size = 'md' }: AppDownloadBadgesProps) {
  const btnStyle = {
    border: `0.5px solid ${light ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)'}`,
    color: light ? 'white' : 'var(--black)',
    padding: size === 'sm' ? '8px 16px' : '12px 20px',
    fontSize: size === 'sm' ? '10px' : '11px',
    gap: size === 'sm' ? '6px' : '8px',
    letterSpacing: '1px',
  }

  return (
    <div className="flex flex-wrap gap-3">
      <a
        href="#"
        className="flex items-center font-semibold uppercase transition-opacity hover:opacity-70"
        style={btnStyle}
      >
        <Smartphone size={size === 'sm' ? 14 : 16} />
        App Store
      </a>
      <a
        href="#"
        className="flex items-center font-semibold uppercase transition-opacity hover:opacity-70"
        style={btnStyle}
      >
        <Smartphone size={size === 'sm' ? 14 : 16} />
        Google Play
      </a>
    </div>
  )
}
