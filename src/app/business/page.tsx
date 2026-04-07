import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import SectionHeader from '@/components/SectionHeader'
import StatBlock from '@/components/StatBlock'
import ConstructionLines from '@/components/ConstructionLines'

export const metadata: Metadata = {
  title: 'Business — SDK pentru Retaileri',
  description: 'Integrează Hausblick AR în platforma ta de e-commerce. Reduci retururile cu 65% și crești conversia cu 38%.',
}

const integrationSteps = [
  {
    num: '01',
    title: 'Audit Catalog',
    desc: 'Analizăm catalogul tău de produse și pregătim modelele 3D pentru primele 500 SKU-uri cu prioritate.',
  },
  {
    num: '02',
    title: 'Integrare SDK',
    desc: 'Echipa noastră tehnică integrează SDK-ul în platforma ta web și/sau mobilă. Documentație completă inclusă.',
  },
  {
    num: '03',
    title: 'Testare & QA',
    desc: 'Testăm experiența AR pe dispozitivele clienților tăi și optimizăm performanța pentru piața României.',
  },
  {
    num: '04',
    title: 'Go Live',
    desc: 'Lansăm funcționalitatea AR pentru clienții tăi. Monitorizăm metricile de conversie și retur în timp real.',
  },
]

export default function Business() {
  return (
    <>
      <Nav />

      {/* Hero */}
      <section
        className="relative pt-32 pb-20 px-6 overflow-hidden"
        style={{ backgroundColor: 'var(--black)', minHeight: '440px' }}
      >
        <ConstructionLines theme="dark" />
        <div className="relative z-10 max-w-screen-xl mx-auto">
          <span className="eyebrow block mb-6" style={{ color: 'var(--red)' }}>HAUSBLICK BUSINESS</span>
          <h1
            className="font-bold uppercase leading-none mb-6"
            style={{ fontSize: 'clamp(36px, 5.5vw, 68px)', letterSpacing: '-2px', color: 'white' }}
          >
            Reduceți retururile<br />
            <span style={{ color: 'var(--red)' }}>cu 65%.</span>
          </h1>
          <p
            className="font-light mb-10"
            style={{ fontSize: '16px', color: 'rgba(255,255,255,0.4)', maxWidth: '520px' }}
          >
            SDK-ul Hausblick aduce vizualizarea AR în platforma ta de e-commerce în mai puțin de 4 săptămâni.
            Fără infrastructură proprie de 3D.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 font-semibold uppercase"
            style={{
              backgroundColor: 'var(--red)',
              color: 'white',
              fontSize: '11px',
              letterSpacing: '1.5px',
            }}
          >
            Solicită Demo →
          </a>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ backgroundColor: 'var(--black)', borderTop: '0.5px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-3">
            {[
              { value: '-65%', label: 'Retururi', desc: 'față de media industriei' },
              { value: '+38%', label: 'Conversie', desc: 'pentru produse cu AR activ' },
              { value: '4 săpt.', label: 'Integrare', desc: 'de la contract la go live' },
            ].map((stat, i) => (
              <div key={i} style={{ borderRight: i < 2 ? '0.5px solid rgba(255,255,255,0.06)' : 'none' }}>
                <StatBlock {...stat} accent="red" light />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SDK explanation */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--taupe-light)' }}>
        <div className="max-w-screen-xl mx-auto">
          <SectionHeader eyebrow="SDK HAUSBLICK" title="Ce include" emphasis="integrarea?" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0" style={{ border: '0.5px solid var(--border)' }}>
            {[
              {
                title: 'Modele 3D Profesionale',
                desc: 'Creăm modelele 3D ale produselor tale cu texturile și dimensiunile exacte. Format optimizat pentru AR mobil.',
              },
              {
                title: 'SDK iOS + Android',
                desc: 'Librărie nativă React Native și Flutter. Integrare simplă în orice aplicație mobilă existentă.',
              },
              {
                title: 'Widget Web AR',
                desc: 'Buton „Vizualizează în camera ta" pe paginile de produs. Funcționează direct din browser mobile, fără descărcare.',
              },
              {
                title: 'Analytics Dashboard',
                desc: 'Monitorizează câți clienți folosesc AR, ce produse vizualizează și cum se corelează cu rata de conversie.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-8"
                style={{
                  borderRight: i % 2 === 0 ? '0.5px solid var(--border)' : 'none',
                  borderBottom: i < 2 ? '0.5px solid var(--border)' : 'none',
                }}
              >
                <div
                  className="w-8 h-0.5 mb-4"
                  style={{ backgroundColor: 'var(--red)' }}
                />
                <h3 className="font-bold uppercase mb-3" style={{ fontSize: '15px', color: 'var(--black)' }}>
                  {item.title}
                </h3>
                <p className="font-light leading-relaxed" style={{ fontSize: '13px', color: 'var(--muted)' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration process */}
      <section className="py-20 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-screen-xl mx-auto">
          <SectionHeader eyebrow="PROCESUL DE INTEGRARE" title="4 pași spre" emphasis="go live" />
          <div className="grid grid-cols-1 md:grid-cols-4" style={{ border: '0.5px solid var(--border)' }}>
            {integrationSteps.map((step, i) => (
              <div
                key={i}
                className="p-8"
                style={{ borderRight: i < 3 ? '0.5px solid var(--border)' : 'none' }}
              >
                <span
                  className="font-mono font-bold block mb-4"
                  style={{ fontSize: '8px', color: 'var(--red)', letterSpacing: '2px' }}
                >
                  {step.num}
                </span>
                <h3 className="font-bold uppercase mb-3" style={{ fontSize: '14px', color: 'var(--black)' }}>
                  {step.title}
                </h3>
                <p className="font-light leading-relaxed" style={{ fontSize: '12px', color: 'var(--muted)' }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--black)' }}>
        <ConstructionLines theme="dark" />
        <div className="relative z-10 max-w-screen-xl mx-auto text-center">
          <h2
            className="font-bold uppercase mb-4"
            style={{ fontSize: '40px', letterSpacing: '-1.5px', color: 'white' }}
          >
            Programează un demo
          </h2>
          <p className="font-light mb-8" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>
            30 de minute cu echipa noastră tehnică. Îți arătăm exact cum funcționează pentru catalogul tău.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-4 font-semibold uppercase"
            style={{
              backgroundColor: 'var(--red)',
              color: 'white',
              fontSize: '11px',
              letterSpacing: '1.5px',
            }}
          >
            Solicită Demo Gratuit →
          </a>
        </div>
      </section>

      <Footer />
    </>
  )
}
