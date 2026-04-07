'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface StatBlockProps {
  value: string
  label: string
  desc: string
  accent?: 'red' | 'taupe'
  light?: boolean
}

export default function StatBlock({
  value,
  label,
  desc,
  accent = 'red',
  light = true,
}: StatBlockProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (isInView) setShown(true)
  }, [isInView])

  const accentColor = accent === 'red' ? 'var(--red)' : 'var(--taupe)'

  return (
    <div ref={ref} className="relative p-8 overflow-hidden">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ backgroundColor: accentColor }} />

      {/* Ghost background number */}
      <div
        className="absolute top-2 right-4 font-mono font-bold select-none pointer-events-none"
        style={{
          fontSize: '120px',
          lineHeight: 1,
          opacity: 0.03,
          color: light ? 'white' : 'black',
        }}
      >
        {value}
      </div>

      <span
        className="eyebrow block mb-3"
        style={{ color: light ? 'rgba(255,255,255,0.3)' : 'var(--muted)' }}
      >
        {label}
      </span>

      <div
        className="font-mono font-bold leading-none mb-2 transition-all duration-700"
        style={{
          fontSize: 'clamp(40px, 5vw, 58px)',
          letterSpacing: '-2px',
          color: 'var(--red)',
          opacity: shown ? 1 : 0,
          transform: shown ? 'translateY(0)' : 'translateY(8px)',
        }}
      >
        {value}
      </div>

      <p
        className="text-xs font-light"
        style={{ color: light ? 'rgba(255,255,255,0.38)' : 'var(--muted)' }}
      >
        {desc}
      </p>
    </div>
  )
}
