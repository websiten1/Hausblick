import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import AppDownloadBadges from '@/components/AppDownloadBadges'
import ConstructionLines from '@/components/ConstructionLines'
import { BLOG_POSTS } from '@/lib/constants'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = BLOG_POSTS.find((p) => p.slug === slug)
  if (!post) return { title: 'Articol negăsit' }
  return {
    title: post.title,
    description: post.excerpt,
  }
}

const POST_CONTENT: Record<string, string> = {
  'evita-retururile-mobilier-ar': `
Retururile de mobilier reprezintă una dintre cele mai mari probleme pentru retailerii online din România. Statisticile arată că între 25-35% din comenzile de mobilier sunt returnate, iar motivul principal este simplu: produsul nu arăta cum se așteptau clienții în spațiul lor.

**Problema fundamentală**

Când cumperi mobilier online, te bazezi pe fotografii de produs realizate în studio, cu iluminare perfectă și în camere model. Realitatea casei tale este diferită — culori diferite, dimensiuni diferite, stil diferit.

**Cum rezolvă AR problema**

Realitatea augmentată permite clientului să plaseze produsul virtual exact în camera sa, la scara reală. Nu în studio foto, ci pe podeaua lui. Cu dimensiunile lui. Cu pereții lui.

Fit Check AI-ul Hausblick merge mai departe — analizează dacă produsul fizic încape în spațiu, dacă blochează trecerile și dacă se potrivește cu mobilierul existent.

**Rezultatele în cifre**

Studiile internaționale arată o reducere de 40-65% a ratei de retur pentru produsele cu vizualizare AR activă. Pe piața românească, estimăm că potențialul este chiar mai mare, dat fiind că adoptarea e-commerce-ului pentru mobilier a explodat post-pandemic.
  `,
  'de-ce-60-la-suta-retururi-ar': `
Un studiu recent al Asociației Retailerilor de Mobilier arată că 60% din retururile de mobilier ar putea fi eliminate dacă cumpărătorul ar putea vedea produsul la scara reală în spațiul său înainte de comandă.

**Principalele motive de retur**

1. Dimensiunile nu se potrivesc cu spațiul (38%)
2. Culoarea/materialul diferă față de așteptări (22%)
3. Stilul nu se integrează cu restul mobilierului (15%)
4. Calitatea nu corespunde prețului (25%)

Primele trei motive, care totalizează 75% din retururi, pot fi direct adresate prin vizualizare AR.

**Costul retururilor pentru retaileri**

Un retur de mobilier costă în medie 15-25% din valoarea produsului (transport, reprocesare, depreciere). Pentru un retailer cu 10M EUR cifră de afaceri și 30% rată de retur, asta înseamnă pierderi anuale de 450.000 - 750.000 EUR.

Investiția în AR devine rapid rentabilă.
  `,
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params
  const post = BLOG_POSTS.find((p) => p.slug === slug)
  if (!post) notFound()

  const content = POST_CONTENT[slug] || post.excerpt

  return (
    <>
      <Nav />

      <section
        className="relative pt-32 pb-20 px-6 overflow-hidden"
        style={{ backgroundColor: 'var(--black)' }}
      >
        <ConstructionLines theme="dark" />
        <div className="relative z-10 max-w-screen-xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Link
              href="/blog"
              className="font-mono font-bold uppercase transition-opacity hover:opacity-60"
              style={{ fontSize: '8px', color: 'rgba(255,255,255,0.4)', letterSpacing: '2px' }}
            >
              ← Blog
            </Link>
            <span style={{ color: 'rgba(255,255,255,0.1)' }}>/</span>
            <span
              className="font-mono font-bold uppercase"
              style={{ fontSize: '8px', color: 'var(--red)', letterSpacing: '2px' }}
            >
              {post.category}
            </span>
          </div>
          <h1
            className="font-bold leading-tight mb-6"
            style={{
              fontSize: 'clamp(28px, 4vw, 52px)',
              letterSpacing: '-1.5px',
              color: 'white',
              maxWidth: '760px',
            }}
          >
            {post.title}
          </h1>
          <span
            className="font-mono"
            style={{ fontSize: '9px', color: 'rgba(255,255,255,0.25)', letterSpacing: '1.5px' }}
          >
            {new Date(post.date).toLocaleDateString('ro-RO', {
              day: '2-digit',
              month: 'long',
              year: 'numeric',
            })}
          </span>
        </div>
      </section>

      <section className="py-16 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-2xl mx-auto">
          <div
            className="prose prose-sm font-light leading-relaxed"
            style={{ fontSize: '15px', color: 'var(--black)', lineHeight: 1.8 }}
          >
            {content.trim().split('\n\n').map((para, i) => {
              if (para.startsWith('**') && para.endsWith('**')) {
                return (
                  <h2
                    key={i}
                    className="font-bold uppercase mt-10 mb-4"
                    style={{ fontSize: '16px', letterSpacing: '-0.3px', color: 'var(--black)' }}
                  >
                    {para.replace(/\*\*/g, '')}
                  </h2>
                )
              }
              if (para.includes('**')) {
                const parts = para.split(/(\*\*[^*]+\*\*)/)
                return (
                  <p key={i} className="mb-5">
                    {parts.map((part, j) =>
                      part.startsWith('**') ? (
                        <strong key={j}>{part.replace(/\*\*/g, '')}</strong>
                      ) : (
                        part
                      )
                    )}
                  </p>
                )
              }
              if (para.match(/^\d+\./)) {
                const items = para.split('\n').filter(Boolean)
                return (
                  <ol key={i} className="mb-5 space-y-2 pl-4">
                    {items.map((item, j) => (
                      <li key={j} style={{ color: 'var(--muted)' }}>{item.replace(/^\d+\.\s/, '')}</li>
                    ))}
                  </ol>
                )
              }
              return (
                <p key={i} className="mb-5" style={{ color: 'var(--muted)' }}>
                  {para}
                </p>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6" style={{ backgroundColor: 'var(--black)' }}>
        <div className="max-w-xl mx-auto text-center">
          <h2
            className="font-bold uppercase mb-4"
            style={{ fontSize: '28px', letterSpacing: '-1px', color: 'white' }}
          >
            Încearcă Hausblick
          </h2>
          <p className="font-light mb-8" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>
            Descarcă gratuit și vizualizează mobila în camera ta.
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
