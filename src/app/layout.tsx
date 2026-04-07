import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/react'
import { spaceGrotesk, spaceMono } from '@/lib/fonts'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Hausblick — Vizualizează mobila în camera ta | AR + AI',
    template: '%s | Hausblick',
  },
  description:
    'Hausblick este prima aplicație AR multi-brand pentru mobilă din România. Scanează camera în 20 secunde și vede cum arată orice produs IKEA, Mobexpert sau Kika la tine acasă.',
  keywords: [
    'mobilă AR',
    'vizualizare mobilă 3D',
    'aplicație mobilă IKEA',
    'realitate augmentată mobilă',
    'Hausblick',
  ],
  openGraph: {
    title: 'Hausblick — Vizualizează mobila în camera ta',
    description:
      'Prima platformă AR multi-brand din România. Scanează, alege și vizualizează mobila înainte să cumperi.',
    url: 'https://hausblick.ro',
    siteName: 'Hausblick',
    locale: 'ro_RO',
    type: 'website',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#E63329',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ro"
      className={`${spaceGrotesk.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
