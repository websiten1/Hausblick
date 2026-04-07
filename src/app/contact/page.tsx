import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import ConstructionLines from '@/components/ConstructionLines'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contactează echipa Hausblick pentru parteneriate, demo-uri sau orice întrebare.',
}

export default function Contact() {
  return (
    <>
      <Nav />

      <section
        className="relative pt-32 pb-20 px-6 overflow-hidden"
        style={{ backgroundColor: 'var(--black)', minHeight: '300px' }}
      >
        <ConstructionLines theme="dark" />
        <div className="relative z-10 max-w-screen-xl mx-auto">
          <span className="eyebrow block mb-6" style={{ color: 'var(--red)' }}>CONTACT</span>
          <h1
            className="font-bold uppercase leading-none"
            style={{ fontSize: 'clamp(40px, 6vw, 72px)', letterSpacing: '-2px', color: 'white' }}
          >
            Hai să<br /><span style={{ color: 'var(--red)' }}>vorbim.</span>
          </h1>
        </div>
      </section>

      <section className="py-20 px-6" style={{ backgroundColor: 'var(--taupe-light)' }}>
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Info */}
            <div>
              <div className="mb-12">
                <span className="eyebrow block mb-3" style={{ color: 'var(--muted)' }}>EMAIL</span>
                <a
                  href="mailto:hello@hausblick.ro"
                  className="font-bold transition-colors hover:text-red"
                  style={{ fontSize: '18px', color: 'var(--black)' }}
                >
                  hello@hausblick.ro
                </a>
              </div>
              <div className="mb-12">
                <span className="eyebrow block mb-3" style={{ color: 'var(--muted)' }}>LOCAȚIE</span>
                <p className="font-light" style={{ fontSize: '14px', color: 'var(--black)' }}>
                  București, România
                </p>
              </div>
              <div>
                <span className="eyebrow block mb-4" style={{ color: 'var(--muted)' }}>PENTRU CE SCRIEȚI</span>
                <ul className="space-y-2">
                  {[
                    'Parteneriate cu retaileri',
                    'Demo SDK pentru business',
                    'Presă și media',
                    'Suport utilizatori',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3"
                      style={{ fontSize: '13px', color: 'var(--muted)' }}
                    >
                      <span style={{ color: 'var(--red)', fontSize: '10px' }}>→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div
              className="p-8"
              style={{ backgroundColor: 'white', border: '0.5px solid var(--border)' }}
            >
              <ContactForm submitLabel="Trimite Mesajul →" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
