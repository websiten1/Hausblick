import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import SectionHeader from '@/components/SectionHeader'
import AppDownloadBadges from '@/components/AppDownloadBadges'
import ConstructionLines from '@/components/ConstructionLines'

export const metadata: Metadata = {
  title: 'Cum Funcționează',
  description: 'Descoperă cum funcționează Hausblick — de la scanarea camerei la vizualizarea mobilei AR și cumpărare.',
}

const steps = [
  {
    num: '01',
    title: 'Scanează Camera',
    subtitle: 'LiDAR ±2cm în 20 de secunde',
    body: `Deschide Hausblick și punctează camera telefonului spre podea. Aplicația folosește senzorul LiDAR (sau ARKit/ARCore pe dispozitive fără LiDAR) pentru a mapa automat dimensiunile camerei cu o precizie de ±2cm.\n\nNu trebuie să faci nimic manual — algoritmul nostru detectează pereții, podeaua și obstacolele în mai puțin de 20 de secunde.`,
    specs: ['Precizie: ±2cm cu LiDAR / ±5cm fără LiDAR', 'Timp scanare: ~20 secunde', 'Suprafață maximă: 120mp'],
    theme: 'dark' as const,
  },
  {
    num: '02',
    title: 'Alege Mobila',
    subtitle: 'Catalog unificat IKEA, Mobexpert, Kika',
    body: `Navighează prin catalogul unificat cu peste 16.000 de produse de la IKEA, Mobexpert și Kika. Filtrează după categorie, stil, dimensiune și interval de preț.\n\nFiecare produs include modelul 3D exact, cu dimensiunile și materialele reale. Adaugă oricâte produse la lista de vizualizare.`,
    specs: ['16.000+ produse 3D', '3 retaileri parteneri', 'Filtre: stil, dimensiune, preț, culoare'],
    theme: 'light' as const,
  },
  {
    num: '03',
    title: 'Vizualizează & Cumpără',
    subtitle: 'AR la scară reală în camera ta',
    body: `Plasează produsul ales în scanul camerei tale. Mișcă-l, rotește-l, schimbă culoarea sau materialul în timp real. Fit Check AI te avertizează automat dacă produsul nu încape sau blochează trecerea.\n\nDacă totul arată bine, cumpără direct din aplicație — ești redirecționat la retailer cu produsul preselectat.`,
    specs: ['Plasare AR la scară 1:1', 'Fit Check AI automat', 'Cumpărare directă cu un tap'],
    theme: 'dark' as const,
  },
]

const faqs = [
  {
    q: 'Am nevoie de iPhone cu LiDAR pentru a folosi Hausblick?',
    a: 'Nu. Hausblick funcționează pe toate iPhone-urile cu iOS 14+ și pe Android-urile cu ARCore. Dispozitivele cu LiDAR (iPhone 12 Pro+) beneficiază de precizie ±2cm, celelalte au ±5cm.',
  },
  {
    q: 'Cât de precise sunt măsurătorile?',
    a: 'Cu LiDAR obții ±2cm, ceea ce este mai precis decât o bandă de măsurat ținută de o singură persoană. Fără LiDAR, ARCore/ARKit oferă ±5cm, suficient pentru marea majoritate a deciziilor de mobilier.',
  },
  {
    q: 'Pot vizualiza mai multe piese simultan?',
    a: 'Da. Cu planul Premium poți plasa nelimitat produse simultan și salva configurații complete de cameră.',
  },
  {
    q: 'Ce se întâmplă dacă produsul nu încape?',
    a: 'Fit Check AI detectează automat dacă produsul depășește spațiul disponibil sau blochează trecerile și te avertizează înainte să comanzi.',
  },
]

export default function CumFunctioneaza() {
  return (
    <>
      <Nav />

      {/* Hero */}
      <section
        className="relative pt-32 pb-20 px-6 overflow-hidden"
        style={{ backgroundColor: 'var(--black)', minHeight: '380px' }}
      >
        <ConstructionLines theme="dark" />
        <div className="relative z-10 max-w-screen-xl mx-auto">
          <span
            className="eyebrow block mb-6"
            style={{ color: 'var(--red)' }}
          >
            CUM FUNCȚIONEAZĂ
          </span>
          <h1
            className="font-bold uppercase leading-none mb-6"
            style={{ fontSize: 'clamp(40px, 6vw, 72px)', letterSpacing: '-2px', color: 'white' }}
          >
            Scanează. Alege.<br />
            <span style={{ color: 'var(--red)' }}>Vizualizează. Cumpără.</span>
          </h1>
          <p
            className="font-light"
            style={{ fontSize: '16px', color: 'rgba(255,255,255,0.4)', maxWidth: '560px' }}
          >
            Trei pași simpli care elimină incertitudinea din cumpărarea de mobilier online.
          </p>
        </div>
      </section>

      {/* Steps */}
      {steps.map((step, i) => (
        <section
          key={i}
          className="relative py-20 px-6 overflow-hidden"
          style={{ backgroundColor: step.theme === 'dark' ? 'var(--black)' : 'var(--taupe-light)' }}
        >
          {step.theme === 'dark' && <ConstructionLines theme="dark" />}
          <div className="relative z-10 max-w-screen-xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="font-mono font-bold"
                    style={{ fontSize: '8px', color: 'var(--red)', letterSpacing: '2px' }}
                  >
                    PASUL {step.num}
                  </span>
                  <div className="w-12 border-t" style={{ borderColor: 'var(--red)', opacity: 0.4 }} />
                </div>
                <h2
                  className="font-bold uppercase mb-2"
                  style={{
                    fontSize: 'clamp(28px, 4vw, 48px)',
                    letterSpacing: '-1px',
                    color: step.theme === 'dark' ? 'white' : 'var(--black)',
                  }}
                >
                  {step.title}
                </h2>
                <p
                  className="font-mono mb-6"
                  style={{ fontSize: '11px', color: 'var(--red)', letterSpacing: '1px' }}
                >
                  {step.subtitle}
                </p>
                {step.body.split('\n\n').map((para, j) => (
                  <p
                    key={j}
                    className="font-light leading-relaxed mb-4"
                    style={{
                      fontSize: '14px',
                      color: step.theme === 'dark' ? 'rgba(255,255,255,0.5)' : 'var(--muted)',
                    }}
                  >
                    {para}
                  </p>
                ))}
              </div>
              <div
                className="p-8"
                style={{
                  backgroundColor: step.theme === 'dark' ? '#1a1a1a' : 'white',
                  border: '0.5px solid',
                  borderColor: step.theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'var(--border)',
                }}
              >
                <span
                  className="eyebrow block mb-4"
                  style={{ color: step.theme === 'dark' ? 'rgba(255,255,255,0.3)' : 'var(--muted)' }}
                >
                  SPECIFICAȚII TEHNICE
                </span>
                <ul className="space-y-3">
                  {step.specs.map((spec, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-3"
                      style={{
                        fontSize: '13px',
                        color: step.theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'var(--black)',
                      }}
                    >
                      <span style={{ color: 'var(--red)', marginTop: '2px', fontSize: '10px' }}>→</span>
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* FAQ */}
      <section className="py-20 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-screen-xl mx-auto">
          <SectionHeader eyebrow="ÎNTREBĂRI FRECVENTE" title="Ai" emphasis="întrebări?" />
          <div style={{ border: '0.5px solid var(--border)' }}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="p-8"
                style={{ borderBottom: i < faqs.length - 1 ? '0.5px solid var(--border)' : 'none' }}
              >
                <h3
                  className="font-bold mb-3"
                  style={{ fontSize: '15px', color: 'var(--black)' }}
                >
                  {faq.q}
                </h3>
                <p className="font-light leading-relaxed" style={{ fontSize: '13px', color: 'var(--muted)' }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 px-6 text-center"
        style={{ backgroundColor: 'var(--black)' }}
      >
        <div className="max-w-xl mx-auto">
          <h2
            className="font-bold uppercase mb-4"
            style={{ fontSize: '36px', letterSpacing: '-1px', color: 'white' }}
          >
            Gata să încerci?
          </h2>
          <p className="font-light mb-8" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>
            Descarcă Hausblick gratuit și scanează prima ta cameră în mai puțin de un minut.
          </p>
          <div className="flex justify-center">
            <AppDownloadBadges light />
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
