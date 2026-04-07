'use client'

import { motion } from 'framer-motion'

interface ConstructionLinesProps {
  theme?: 'dark' | 'light' | 'red'
  horizontal?: boolean
  vertical?: boolean
  horizontalPos?: string
  verticalPos?: string
}

export default function ConstructionLines({
  theme = 'light',
  horizontal = true,
  vertical = true,
  horizontalPos = '50%',
  verticalPos = '60%',
}: ConstructionLinesProps) {
  const color =
    theme === 'dark'
      ? 'rgba(255,255,255,0.06)'
      : theme === 'red'
      ? 'rgba(255,255,255,0.12)'
      : 'rgba(0,0,0,0.06)'

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {horizontal && (
        <motion.div
          className="absolute left-0 right-0 h-px"
          style={{ top: horizontalPos, backgroundColor: color }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        />
      )}
      {vertical && (
        <motion.div
          className="absolute top-0 bottom-0 w-px"
          style={{ left: verticalPos, backgroundColor: color }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.35 }}
        />
      )}
    </div>
  )
}
