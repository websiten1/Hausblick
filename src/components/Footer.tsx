import Link from 'next/link'
import Image from 'next/image'
import { NAV_LINKS } from '@/lib/constants'

const LEGAL_LINKS = [
  { href: '/privacy', label: 'Politică Confidențialitate' },
  { href: '/terms', label: 'Termeni & Condiții' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#111111', borderTop: '3px solid var(--red)' }}>
      <div className="max-w-screen-xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left: brand */}
          <div>
            <Image
              src="/logo-full.jpeg"
              alt="Hausblick"
              width={160}
              height={22}
              className="h-5 w-auto mb-4"
              style={{ filter: 'invert(1) brightness(10)' }}
            />
            <p
              className="font-light leading-relaxed mb-6"
              style={{ fontSize: '12px', color: 'rgba(255,255,255,0.38)', maxWidth: '260px' }}
            >
              Prima platformă AR multi-brand pentru mobilier din România.
            </p>
            <p
              className="font-mono"
              style={{ fontSize: '8px', color: 'rgba(255,255,255,0.2)', letterSpacing: '1.5px' }}
            >
              © 2025 Hausblick. Toate drepturile rezervate.
            </p>
          </div>

          {/* Center: nav links */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            {[...NAV_LINKS, ...LEGAL_LINKS].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono uppercase transition-colors hover:text-white"
                style={{
                  fontSize: '9px',
                  color: 'rgba(255,255,255,0.5)',
                  letterSpacing: '1.5px',
                  lineHeight: '1.8',
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: download */}
          <div>
            <span
              className="eyebrow block mb-4"
              style={{ color: 'rgba(255,255,255,0.3)' }}
            >
              Descarcă aplicația
            </span>
            <div className="space-y-3">
              <a
                href="#"
                className="flex items-center gap-3 py-3 px-4 font-semibold uppercase transition-opacity hover:opacity-70"
                style={{
                  border: '0.5px solid rgba(255,255,255,0.15)',
                  color: 'white',
                  fontSize: '10px',
                  letterSpacing: '1.5px',
                }}
              >
                App Store
              </a>
              <a
                href="#"
                className="flex items-center gap-3 py-3 px-4 font-semibold uppercase transition-opacity hover:opacity-70"
                style={{
                  border: '0.5px solid rgba(255,255,255,0.15)',
                  color: 'white',
                  fontSize: '10px',
                  letterSpacing: '1.5px',
                }}
              >
                Google Play
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="max-w-screen-xl mx-auto px-6 py-4">
          <span
            className="font-mono"
            style={{
              fontSize: '8px',
              color: 'rgba(255,255,255,0.15)',
              letterSpacing: '2.5px',
            }}
          >
            HAUSBLICK · SMART FURNITURE VISUALIZATION · BUCUREȘTI, ROMÂNIA
          </span>
        </div>
      </div>
    </footer>
  )
}
