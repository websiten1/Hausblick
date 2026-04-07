'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '@/lib/constants'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          height: '64px',
          backgroundColor: scrolled ? 'rgba(17,17,17,0.97)' : '#111111',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
          borderBottom: '0.5px solid rgba(255,255,255,0.08)',
        }}
      >
        <div className="max-w-screen-xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo-full.jpeg"
              alt="Hausblick"
              width={180}
              height={25}
              className="h-5 w-auto"
              style={{ filter: 'invert(1) brightness(10)' }}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative font-semibold uppercase transition-colors duration-150"
                style={{
                  fontSize: '11px',
                  letterSpacing: '1.5px',
                  color: pathname === link.href ? 'white' : 'rgba(255,255,255,0.6)',
                }}
              >
                {link.label}
                {pathname === link.href && (
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-0.5"
                    style={{ backgroundColor: 'var(--red)' }}
                  />
                )}
              </Link>
            ))}
            <Link
              href="#download"
              className="px-5 py-2 font-semibold uppercase transition-colors duration-150"
              style={{
                backgroundColor: 'var(--red)',
                color: 'white',
                fontSize: '11px',
                letterSpacing: '1.5px',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--red-dark)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--red)' }}
            >
              Descarcă App
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setOpen(true)}
            aria-label="Deschide meniu"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className="fixed inset-0 z-50 md:hidden transition-opacity duration-300"
        style={{
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
        }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          onClick={() => setOpen(false)}
        />

        {/* Drawer */}
        <div
          className="absolute top-0 right-0 bottom-0 w-72 flex flex-col transition-transform duration-300"
          style={{
            backgroundColor: '#111111',
            transform: open ? 'translateX(0)' : 'translateX(100%)',
          }}
        >
          <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <Image
              src="/logo-full.jpeg"
              alt="Hausblick"
              width={140}
              height={20}
              className="h-4 w-auto"
              style={{ filter: 'invert(1) brightness(10)' }}
            />
            <button onClick={() => setOpen(false)} className="text-white p-1">
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center px-6 font-semibold uppercase transition-colors"
                style={{
                  height: '48px',
                  fontSize: '11px',
                  letterSpacing: '1.5px',
                  color: pathname === link.href ? 'white' : 'rgba(255,255,255,0.6)',
                  borderBottom: '0.5px solid rgba(255,255,255,0.06)',
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="p-6 border-t space-y-3" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <a
              href="#"
              className="flex items-center justify-center gap-2 py-3 font-semibold uppercase text-white"
              style={{
                backgroundColor: 'var(--red)',
                fontSize: '11px',
                letterSpacing: '1.5px',
              }}
            >
              App Store
            </a>
            <a
              href="#"
              className="flex items-center justify-center gap-2 py-3 font-semibold uppercase"
              style={{
                border: '0.5px solid rgba(255,255,255,0.2)',
                color: 'white',
                fontSize: '11px',
                letterSpacing: '1.5px',
              }}
            >
              Google Play
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
