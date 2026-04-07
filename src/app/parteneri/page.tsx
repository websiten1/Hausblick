import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import SectionHeader from '@/components/SectionHeader'
import ConstructionLines from '@/components/ConstructionLines'

export const metadata: Metadata = {
  title: 'Parteneri',
  description: 'Descoperă catalogul de mobilier Hausblick: IKEA, Mobexpert și Kika — toate într-o singură aplicație AR.',
}

const partners = [
  {
    name: 'IKEA',
    products: '8.000+',
    desc: 'Catalogul complet IKEA — de la serii clasice BILLY și KALLAX la colecții premium BESTÅ. Toate dimensiunile, toate culorile, modele 3D exacte.',
    categories: ['Dormitor', 'Living', 'Bucătărie', 'Birou', 'Depozitare'],
    color: '#0058A3',
  },
  {
    name: 'Mobexpert',
    products: '5.000+',
    desc: 'Cel mai mare retailer de mobilier din România. Colecții complete pentru fiecare cameră, cu opțiuni de personalizare și livrare rapidă.',
    categories: ['Dormitor', 'Living', 'Sufragerie', 'Baie', 'Outdoor'],
    color: '#C8102E',
  },
  {
    name: 'Kika',
    products: '3.000+',
    desc: 'Design european la prețuri accesibile. Colecții moderne și funcționale pentru apartamente și case din România.',
    categories: ['Living', 'Dormitor', 'Copii', 'Decorațiuni', 'Textile'],
    color: '#F5811F',
  },
]

export default function Parteneri() {
  return (
    <>
      <Nav />

      {/* Hero */}
      <section
        className="relative pt-32 pb-20 px-6 overflow-hidden"
        style={{ backgroundColor: 'var(--black)' }}
      >
        <ConstructionLines theme="dark" />
        <div className="relative z-10 max-w-screen-xl mx-auto">
          <span className="eyebrow block mb-6" style={{ color: 'var(--red)' }}>PARTENERI HAUSBLICK</span>
          <h1
            className="font-bold uppercase leading-none mb-6"
            style={{ fontSize: 'clamp(40px, 6vw, 72px)', letterSpacing: '-2px', color: 'white' }}
          >
            Un catalog.<br />
            <span style={{ color: 'var(--red)' }}>Trei retaileri.</span>
          </h1>
          <p
            className="font-light"
            style={{ fontSize: '16px', color: 'rgba(255,255,255,0.4)', maxWidth: '480px' }}
          >
            16.000+ produse de la IKEA, Mobexpert și Kika — toate vizualizabile AR în camera ta.
          </p>
        </div>
      </section>

      {/* Partner sections */}
      {partners.map((partner, i) => (
        <section
          key={i}
          className="py-20 px-6"
          style={{ backgroundColor: i % 2 === 0 ? 'var(--taupe-light)' : 'white' }}
        >
          <div className="max-w-screen-xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <div>
                <div
                  className="inline-block px-4 py-2 mb-6"
                  style={{ backgroundColor: partner.color }}
                >
                  <span
                    className="font-bold uppercase"
                    style={{ fontSize: '22px', color: 'white', letterSpacing: '-0.5px' }}
                  >
                    {partner.name}
                  </span>
                </div>
                <div className="flex items-baseline gap-3 mb-4">
                  <span
                    className="font-mono font-bold"
                    style={{ fontSize: '48px', color: 'var(--red)', letterSpacing: '-2px', lineHeight: 1 }}
                  >
                    {partner.products}
                  </span>
                  <span
                    className="font-mono"
                    style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '2px' }}
                  >
                    PRODUSE VIZUALIZABILE
                  </span>
                </div>
                <p
                  className="font-light leading-relaxed mb-8"
                  style={{ fontSize: '14px', color: 'var(--muted)' }}
                >
                  {partner.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {partner.categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-3 py-1 font-mono font-bold uppercase"
                      style={{
                        fontSize: '8px',
                        letterSpacing: '1.5px',
                        backgroundColor: 'var(--taupe-mid)',
                        color: 'var(--muted)',
                      }}
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="p-12 flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--black)',
                  minHeight: '280px',
                  border: '0.5px solid rgba(255,255,255,0.06)',
                }}
              >
                <div className="text-center">
                  <div
                    className="font-bold uppercase mb-3"
                    style={{ fontSize: '56px', color: 'white', opacity: 0.15, letterSpacing: '-2px' }}
                  >
                    {partner.name}
                  </div>
                  <span
                    className="font-mono"
                    style={{ fontSize: '8px', color: 'rgba(255,255,255,0.25)', letterSpacing: '2px' }}
                  >
                    MODELE 3D DISPONIBILE ÎN HAUSBLICK
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Become a partner */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--black)' }}>
        <ConstructionLines theme="dark" />
        <div className="relative z-10 max-w-screen-xl mx-auto">
          <SectionHeader eyebrow="PARTENERI NOI" title="Devino" emphasis="partener" light />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <p className="font-light leading-relaxed" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)' }}>
              Ești retailer de mobilier și vrei să oferi clienților tăi experiența AR Hausblick?
              Integrarea durează mai puțin de 4 săptămâni și crești conversia cu până la +38%.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 font-semibold uppercase text-center"
              style={{
                backgroundColor: 'var(--red)',
                color: 'white',
                fontSize: '11px',
                letterSpacing: '1.5px',
              }}
            >
              Contactează-ne →
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
