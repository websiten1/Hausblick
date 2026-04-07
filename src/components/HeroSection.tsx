'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import AppDownloadBadges from './AppDownloadBadges'
import ConstructionLines from './ConstructionLines'

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex overflow-hidden"
      style={{ backgroundColor: '#111111', paddingTop: '64px' }}
    >
      <ConstructionLines theme="dark" horizontalPos="50%" verticalPos="60%" />

      {/* Left column */}
      <div className="relative z-10 flex flex-col justify-center px-8 md:px-16 lg:px-24 w-full md:w-[60%] py-20">
        {/* Eyebrow */}
        <motion.div
          className="flex items-center gap-3 mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-5 h-px" style={{ backgroundColor: 'var(--red)' }} />
          <span
            className="font-mono font-bold uppercase"
            style={{ fontSize: '8px', letterSpacing: '3px', color: 'var(--taupe)' }}
          >
            Smart Furniture Visualization · App Mobile
          </span>
        </motion.div>

        {/* H1 */}
        <div className="mb-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span
              className="block font-bold uppercase leading-none"
              style={{
                fontSize: 'clamp(64px, 8vw, 100px)',
                letterSpacing: '-3px',
                color: 'white',
              }}
            >
              HAUS
            </span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span
              className="block font-bold uppercase leading-none"
              style={{
                fontSize: 'clamp(64px, 8vw, 100px)',
                letterSpacing: '-3px',
                color: 'var(--red)',
              }}
            >
              BLICK
            </span>
          </motion.div>
        </div>

        {/* Divider + tagline */}
        <motion.div
          className="flex items-center gap-4 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <div className="w-11 h-px" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }} />
          <span
            className="font-mono"
            style={{ fontSize: '10px', color: 'rgba(255,255,255,0.45)', letterSpacing: '2px' }}
          >
            VIZUALIZEAZĂ MOBILA ÎNAINTE SĂ O CUMPERI
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          className="font-light leading-relaxed mb-10"
          style={{
            fontSize: '14px',
            color: 'rgba(255,255,255,0.4)',
            maxWidth: '480px',
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          Scanează camera în 20 de secunde cu LiDAR ±2cm și vede cum arată orice produs
          IKEA, Mobexpert sau Kika exact în spațiul tău. Fără surprize. Fără retururi.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
        >
          <AppDownloadBadges light />
        </motion.div>
      </div>

      {/* Right column */}
      <div
        className="hidden md:flex relative w-[40%] items-center justify-center overflow-hidden"
        style={{ backgroundColor: '#141414' }}
      >
        {/* CSS grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '56px 56px',
          }}
        />

        {/* Ghost circles */}
        {[280, 380, 480].map((size, i) => (
          <div
            key={i}
            className="absolute border pointer-events-none"
            style={{
              width: size,
              height: size,
              borderColor: `rgba(255,255,255,${0.02 + i * 0.01})`,
              borderWidth: '0.5px',
              borderRadius: '50%',
            }}
          />
        ))}

        {/* [H] mark */}
        <div className="relative z-10 flex flex-col items-center gap-4">
          <Image
            src="/logo-mark.jpeg"
            alt="H"
            width={180}
            height={147}
            className="w-40 h-auto"
            style={{ filter: 'invert(0)' }}
          />
          <span
            className="font-mono font-bold uppercase tracking-widest"
            style={{ fontSize: '9px', color: 'rgba(255,255,255,0.25)', letterSpacing: '4px' }}
          >
            HAUSBLICK
          </span>
        </div>

        {/* Construction lines */}
        <ConstructionLines theme="dark" horizontalPos="50%" verticalPos="50%" />
      </div>
    </section>
  )
}
