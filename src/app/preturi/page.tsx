'use client'

import { useState } from 'react'
import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import SectionHeader from '@/components/SectionHeader'
import PricingCard from '@/components/PricingCard'
import ConstructionLines from '@/components/ConstructionLines'

const plans = [
  {
    model: '01',
    title: 'Gratuit',
    price: '0 RON',
    period: '/ lună',
    features: [
      'Scanare AR a camerei',
      '5 produse vizualizate / lună',
      'Catalog IKEA de bază',
      'Fit Check AI',
      'Salvare 1 configurație',
    ],
    cta: 'Descarcă Gratuit',
    ctaHref: '#download',
    theme: 'dark' as const,
    featured: false,
  },
  {
    model: '02',
    title: 'Premium',
    price: '19 RON',
    period: '/ lună',
    features: [
      'Scanare AR nelimitată',
      'Produse nelimitate / lună',
      'Catalog complet (IKEA + Mobexpert + Kika)',
      'Fit Check AI avansat',
      'Configurații nelimitate salvate',
      'Style Match AI',
      'Alerte preț',
      'Fără reclame',
    ],
    cta: 'Începe 7 Zile Gratuit',
    ctaHref: '#download',
    theme: 'red' as const,
    featured: true,
  },
  {
    model: '03',
    title: 'Business',
    price: 'Contact',
    features: [
      'SDK pentru retaileri',
      'Integrare catalog personalizat',
      'Branding white-label',
      'Dashboard analytics',
      'Support dedicat',
      'SLA garantat',
    ],
    cta: 'Solicită Demo',
    ctaHref: '/contact',
    theme: 'taupe' as const,
    featured: false,
  },
]

const faqPricing = [
  {
    q: 'Pot anula abonamentul oricând?',
    a: 'Da. Poți anula oricând din setările aplicației, fără penalități.',
  },
  {
    q: 'Ce se întâmplă cu configurațiile mele dacă trec la planul Gratuit?',
    a: 'Configurațiile salvate rămân stocate timp de 30 de zile, dar nu le poți edita. La reactivarea Premium, accesul este imediat restaurat.',
  },
  {
    q: 'Există discount pentru plată anuală?',
    a: 'Da — la plată anuală beneficiezi de 20% reducere, echivalent 2 luni gratuite.',
  },
]

export default function Preturi() {
  const [annual, setAnnual] = useState(false)

  const premiumPrice = annual ? '15 RON' : '19 RON'

  return (
    <>
      <Nav />

      {/* Hero */}
      <section
        className="relative pt-32 pb-20 px-6 overflow-hidden"
        style={{ backgroundColor: 'var(--black)' }}
      >
        <ConstructionLines theme="dark" />
        <div className="relative z-10 max-w-screen-xl mx-auto text-center">
          <span className="eyebrow block mb-6" style={{ color: 'var(--red)' }}>PREȚURI</span>
          <h1
            className="font-bold uppercase leading-none mb-6"
            style={{ fontSize: 'clamp(40px, 6vw, 72px)', letterSpacing: '-2px', color: 'white' }}
          >
            Simplu și<br /><span style={{ color: 'var(--red)' }}>transparent.</span>
          </h1>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span
              className="font-mono font-bold uppercase"
              style={{ fontSize: '10px', color: !annual ? 'white' : 'rgba(255,255,255,0.35)', letterSpacing: '1.5px' }}
            >
              Lunar
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className="relative w-12 h-6 transition-colors"
              style={{ backgroundColor: annual ? 'var(--red)' : 'rgba(255,255,255,0.15)' }}
            >
              <div
                className="absolute top-1 w-4 h-4 bg-white transition-transform"
                style={{ left: annual ? '26px' : '4px' }}
              />
            </button>
            <span
              className="font-mono font-bold uppercase"
              style={{ fontSize: '10px', color: annual ? 'white' : 'rgba(255,255,255,0.35)', letterSpacing: '1.5px' }}
            >
              Anual
            </span>
            {annual && (
              <span
                className="px-2 py-1 font-mono font-bold"
                style={{ fontSize: '8px', backgroundColor: 'var(--red)', color: 'white', letterSpacing: '1px' }}
              >
                -20%
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--taupe-light)' }}>
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0" style={{ border: '0.5px solid var(--border)' }}>
            {plans.map((plan, i) => (
              <div key={i} style={{ borderRight: i < 2 ? '0.5px solid var(--border)' : 'none' }}>
                <PricingCard
                  {...plan}
                  price={plan.title === 'Premium' ? premiumPrice : plan.price}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-screen-xl mx-auto">
          <SectionHeader eyebrow="COMPARAȚIE PLANURI" title="Toate" emphasis="funcțiile" />
          <div className="overflow-x-auto">
            <table className="w-full" style={{ borderCollapse: 'collapse', border: '0.5px solid var(--border)' }}>
              <thead>
                <tr style={{ borderBottom: '0.5px solid var(--border)' }}>
                  <th className="px-6 py-4 text-left" style={{ fontSize: '11px', color: 'var(--muted)' }}>Funcție</th>
                  {['Gratuit', 'Premium', 'Business'].map((plan, i) => (
                    <th
                      key={plan}
                      className="px-6 py-4 text-center font-mono font-bold uppercase"
                      style={{ fontSize: '9px', color: i === 1 ? 'var(--red)' : 'var(--black)', letterSpacing: '1.5px' }}
                    >
                      {plan}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Scanare AR', '✓', '✓', '✓'],
                  ['Produse / lună', '5', 'Nelimitat', 'Nelimitat'],
                  ['Catalog IKEA', '✓', '✓', '✓'],
                  ['Catalog Mobexpert + Kika', '✗', '✓', '✓'],
                  ['Fit Check AI', '✓', '✓ Avansat', '✓ Avansat'],
                  ['Style Match AI', '✗', '✓', '✓'],
                  ['Configurații salvate', '1', 'Nelimitat', 'Nelimitat'],
                  ['Alerte preț', '✗', '✓', '✓'],
                  ['SDK / White-label', '✗', '✗', '✓'],
                  ['Analytics dashboard', '✗', '✗', '✓'],
                ].map(([feature, ...vals], i) => (
                  <tr key={i} style={{ borderBottom: '0.5px solid var(--border)' }}>
                    <td className="px-6 py-3" style={{ fontSize: '13px', color: 'var(--black)' }}>{feature}</td>
                    {vals.map((val, j) => (
                      <td
                        key={j}
                        className="px-6 py-3 text-center font-mono"
                        style={{
                          fontSize: '12px',
                          color: val === '✓' || val?.startsWith('✓') ? '#16A34A' : val === '✗' ? 'rgba(0,0,0,0.2)' : 'var(--black)',
                          backgroundColor: j === 1 ? 'rgba(230,51,41,0.02)' : 'transparent',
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

      {/* FAQ */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--taupe-light)' }}>
        <div className="max-w-screen-xl mx-auto">
          <SectionHeader eyebrow="FAQ PREȚURI" title="Întrebări" emphasis="despre abonamente" />
          <div style={{ border: '0.5px solid var(--border)' }}>
            {faqPricing.map((faq, i) => (
              <div
                key={i}
                className="p-8"
                style={{ borderBottom: i < faqPricing.length - 1 ? '0.5px solid var(--border)' : 'none' }}
              >
                <h3 className="font-bold mb-3" style={{ fontSize: '15px', color: 'var(--black)' }}>{faq.q}</h3>
                <p className="font-light leading-relaxed" style={{ fontSize: '13px', color: 'var(--muted)' }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
