'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import HeroSection from '@/components/HeroSection'
import SectionHeader from '@/components/SectionHeader'
import FeatureCard from '@/components/FeatureCard'
import StatBlock from '@/components/StatBlock'
import TestimonialCard from '@/components/TestimonialCard'
import PartnerLogo from '@/components/PartnerLogo'
import AppDownloadBadges from '@/components/AppDownloadBadges'
import ConstructionLines from '@/components/ConstructionLines'
import { FEATURES, STATS, TESTIMONIALS, PARTNERS } from '@/lib/constants'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

export default function HomePage() {
  return (
    <>
      <Nav />

      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Social Proof Bar */}
      <div
        className="flex items-center justify-center gap-8 px-6 overflow-x-auto"
        style={{
          height: '64px',
          backgroundColor: 'white',
          borderTop: '0.5px solid var(--border)',
          borderBottom: '0.5px solid var(--border)',
        }}
      >
        {PARTNERS.map((p) => (
          <span
            key={p.name}
            className="font-bold uppercase whitespace-nowrap"
            style={{ fontSize: '13px', color: 'rgba(0,0,0,0.25)', letterSpacing: '1px' }}
          >
            {p.name}
          </span>
        ))}
        <div className="w-px h-6 bg-border" />
        <span
          className="font-mono whitespace-nowrap"
          style={{ fontSize: '9px', color: 'var(--muted)', letterSpacing: '2px' }}
        >
          DISPONIBIL PE APP STORE · GOOGLE PLAY
        </span>
      </div>

      {/* Section 3: How It Works */}
      <section className="relative py-20 px-6" style={{ backgroundColor: 'var(--taupe-light)' }}>
        <div className="max-w-screen-xl mx-auto">
          <SectionHeader eyebrow="CUM FUNCȚIONEAZĂ" title="Trei pași simpli" emphasis="spre decizia perfectă" />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ border: '0.5px solid var(--border)' }}
          >
            {[
              {
                num: '01',
                tag: 'PASUL 01',
                title: 'Scanează Camera',
                body: 'Deschide aplicația și scanează camera în 20 de secunde. LiDAR-ul măsoară automat cu precizie ±2cm. Nicio bandă de măsurat necesară.',
                meta: '20 secunde · LiDAR ±2cm',
              },
              {
                num: '02',
                tag: 'PASUL 02',
                title: 'Alege Mobila',
                body: 'Navighează prin catalogul unificat IKEA, Mobexpert și Kika. Filtrează după stil, dimensiune și preț direct din aplicație.',
                meta: '16.000+ produse · 3 retaileri',
              },
              {
                num: '03',
                tag: 'PASUL 03',
                title: 'Vizualizează & Cumpără',
                body: 'Plasează produsul în camera ta la scară reală. Dacă totul arată bine, cumpără direct din aplicație cu un singur tap.',
                meta: 'AR la scară reală · Cumpără direct',
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="relative p-8 overflow-hidden"
                style={{
                  borderRight: i < 2 ? '0.5px solid var(--border)' : 'none',
                }}
              >
                {/* Ghost number */}
                <div
                  className="absolute top-2 right-4 font-mono font-bold select-none pointer-events-none"
                  style={{ fontSize: '72px', opacity: 0.05, color: 'var(--black)', lineHeight: 1 }}
                >
                  {step.num}
                </div>

                {/* Tag */}
                <div className="flex items-center gap-2 mb-5">
                  <span
                    className="font-mono font-bold"
                    style={{ fontSize: '8px', color: 'var(--red)', letterSpacing: '2px' }}
                  >
                    {step.tag}
                  </span>
                  <div className="flex-1 border-t" style={{ borderColor: 'var(--red)', opacity: 0.3 }} />
                </div>

                <h3
                  className="font-bold uppercase mb-3"
                  style={{ fontSize: '20px', letterSpacing: '-0.5px', color: 'var(--black)' }}
                >
                  {step.title}
                </h3>
                <p className="leading-relaxed mb-6" style={{ fontSize: '12px', color: 'var(--muted)' }}>
                  {step.body}
                </p>
                <span
                  className="font-mono"
                  style={{ fontSize: '8px', color: 'var(--muted)', letterSpacing: '1.5px' }}
                >
                  {step.meta}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 4: Feature Grid */}
      <section>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {FEATURES.map((feat, i) => (
            <motion.div key={i} variants={fadeUp}>
              <FeatureCard {...feat} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Section 5: Big Stats */}
      <section className="relative" style={{ backgroundColor: 'var(--black)' }}>
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STATS.map((stat, i) => (
              <div
                key={i}
                style={{ borderRight: i < 3 ? '0.5px solid rgba(255,255,255,0.06)' : 'none' }}
              >
                <StatBlock {...stat} accent={i % 2 === 0 ? 'red' : 'taupe'} light />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Competitor Comparison */}
      <section className="py-20 px-6 overflow-x-auto" style={{ backgroundColor: 'var(--taupe-light)' }}>
        <div className="max-w-screen-xl mx-auto">
          <SectionHeader eyebrow="COMPARAȚIE" title="De ce" emphasis="Hausblick?" />

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]" style={{ borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {[
                    { label: 'Criteriu', bg: 'var(--black)' },
                    { label: 'IKEA Place', bg: '#3A5F8F' },
                    { label: 'Wayfair / Houzz', bg: '#3A6B52' },
                    { label: 'HAUSBLICK ✦', bg: 'var(--red)' },
                  ].map((col) => (
                    <th
                      key={col.label}
                      className="px-4 py-3 text-left"
                      style={{
                        backgroundColor: col.bg,
                        fontFamily: 'var(--font-mono)',
                        fontSize: '8px',
                        color: 'white',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        fontWeight: 700,
                      }}
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { criteria: 'Multi-retailer', ikea: '✗', wayfair: '~', hausblick: '✓' },
                  { criteria: 'Disponibil România', ikea: '~', wayfair: '✗', hausblick: '✓' },
                  { criteria: 'Scan real LiDAR', ikea: '✓', wayfair: '✗', hausblick: '✓' },
                  { criteria: 'Fit Check AI', ikea: '✗', wayfair: '✗', hausblick: '✓' },
                  { criteria: 'Showroom Virtual', ikea: '✗', wayfair: '~', hausblick: '✓' },
                  { criteria: 'Revenue model', ikea: 'Single-brand', wayfair: 'Subscription', hausblick: 'Freemium + SDK' },
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: '0.5px solid var(--border)' }}>
                    <td className="px-4 py-3 font-medium" style={{ fontSize: '12px', backgroundColor: 'white' }}>
                      {row.criteria}
                    </td>
                    {[row.ikea, row.wayfair, row.hausblick].map((val, j) => (
                      <td
                        key={j}
                        className="px-4 py-3 font-mono"
                        style={{
                          fontSize: '12px',
                          fontWeight: j === 2 ? 700 : 400,
                          color:
                            val === '✓'
                              ? '#16A34A'
                              : val === '✗'
                              ? 'var(--red)'
                              : 'var(--muted)',
                          backgroundColor:
                            j === 2 && val === '✓'
                              ? 'var(--red-light)'
                              : j === 2
                              ? 'rgba(230,51,41,0.03)'
                              : 'white',
                        }}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 7: Testimonials */}
      <section className="py-20 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-screen-xl mx-auto">
          <SectionHeader eyebrow="RECENZII" title="Ce spun" emphasis="utilizatorii" />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ border: '0.5px solid var(--border)' }}
          >
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                style={{ borderRight: i < 2 ? '0.5px solid var(--border)' : 'none' }}
              >
                <TestimonialCard {...t} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 8: Partners */}
      <section className="relative py-20 px-6 overflow-hidden" style={{ backgroundColor: 'var(--black)' }}>
        <ConstructionLines theme="dark" />
        <div className="relative z-10 max-w-screen-xl mx-auto">
          <SectionHeader eyebrow="PARTENERI HAUSBLICK" title="Catalog" emphasis="unificat" light />

          <div
            className="grid grid-cols-1 md:grid-cols-3"
            style={{ border: '0.5px solid rgba(255,255,255,0.06)' }}
          >
            {PARTNERS.map((p, i) => (
              <div
                key={i}
                className="p-8"
                style={{ borderRight: i < 2 ? '0.5px solid rgba(255,255,255,0.06)' : 'none' }}
              >
                <PartnerLogo name={p.name} products={p.products} light />
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/parteneri"
              className="inline-block py-3 px-8 font-semibold uppercase transition-colors hover:opacity-80"
              style={{
                border: '0.5px solid rgba(255,255,255,0.2)',
                color: 'white',
                fontSize: '11px',
                letterSpacing: '1.5px',
              }}
            >
              Vezi toți partenerii →
            </Link>
          </div>
        </div>
      </section>

      {/* Section 9: Download CTA */}
      <section id="download" className="flex flex-col md:flex-row min-h-[480px]">
        {/* Left */}
        <div
          className="relative flex flex-col justify-center px-12 py-16 w-full md:w-[60%] overflow-hidden"
          style={{ backgroundColor: 'var(--black)' }}
        >
          <ConstructionLines theme="dark" />
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span
                className="block font-bold uppercase leading-none"
                style={{ fontSize: 'clamp(48px, 6vw, 72px)', letterSpacing: '-2px', color: 'white' }}
              >
                DESCARCĂ
              </span>
              <span
                className="block font-bold uppercase leading-none mb-6"
                style={{ fontSize: 'clamp(48px, 6vw, 72px)', letterSpacing: '-2px', color: 'var(--red)' }}
              >
                HAUSBLICK
              </span>
              <p
                className="font-light mb-8"
                style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)', maxWidth: '380px' }}
              >
                Gratuit pe iOS și Android. Vizualizează mobila din catalogul IKEA, Mobexpert și Kika direct în camera ta.
              </p>
              <AppDownloadBadges light />
            </motion.div>
          </div>
        </div>

        {/* Right */}
        <div
          className="relative flex items-center justify-center w-full md:w-[40%] py-16 overflow-hidden"
          style={{ backgroundColor: 'var(--red)' }}
        >
          <div
            className="absolute border pointer-events-none"
            style={{
              width: 320,
              height: 320,
              borderColor: 'rgba(0,0,0,0.1)',
              borderWidth: '0.5px',
              borderRadius: '50%',
            }}
          />
          <div className="relative z-10 text-center">
            <div
              className="font-bold uppercase"
              style={{ fontSize: '120px', lineHeight: 1, color: 'white', opacity: 0.9 }}
            >
              H
            </div>
            <span
              className="font-mono block mt-2"
              style={{ fontSize: '9px', color: 'rgba(255,255,255,0.6)', letterSpacing: '4px' }}
            >
              hausblick.ro
            </span>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
