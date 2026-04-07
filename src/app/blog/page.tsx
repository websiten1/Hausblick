import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import SectionHeader from '@/components/SectionHeader'
import ConstructionLines from '@/components/ConstructionLines'
import { BLOG_POSTS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articole despre AR în mobilier, designul casei și tendințele din industria de retail din România.',
}

export default function Blog() {
  return (
    <>
      <Nav />

      <section
        className="relative pt-32 pb-20 px-6 overflow-hidden"
        style={{ backgroundColor: 'var(--black)' }}
      >
        <ConstructionLines theme="dark" />
        <div className="relative z-10 max-w-screen-xl mx-auto">
          <span className="eyebrow block mb-6" style={{ color: 'var(--red)' }}>BLOG</span>
          <h1
            className="font-bold uppercase leading-none"
            style={{ fontSize: 'clamp(40px, 6vw, 72px)', letterSpacing: '-2px', color: 'white' }}
          >
            Articole despre<br />
            <span style={{ color: 'var(--red)' }}>AR & Mobilier.</span>
          </h1>
        </div>
      </section>

      <section className="py-20 px-6" style={{ backgroundColor: 'var(--taupe-light)' }}>
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0" style={{ border: '0.5px solid var(--border)' }}>
            {BLOG_POSTS.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block group"
                style={{ borderRight: (i + 1) % 3 !== 0 ? '0.5px solid var(--border)' : 'none' }}
              >
                <article
                  className="h-full flex flex-col"
                  style={{
                    borderTop: '3px solid var(--red)',
                    borderBottom: i < BLOG_POSTS.length - 3 ? '0.5px solid var(--border)' : 'none',
                    backgroundColor: 'white',
                  }}
                >
                  <div className="p-6 flex flex-col flex-1">
                    <span
                      className="font-mono font-bold uppercase block mb-3"
                      style={{ fontSize: '8px', color: 'var(--red)', letterSpacing: '2px' }}
                    >
                      {post.category}
                    </span>
                    <h2
                      className="font-bold mb-3 leading-tight group-hover:text-red transition-colors"
                      style={{ fontSize: '18px', color: 'var(--black)' }}
                    >
                      {post.title}
                    </h2>
                    <p
                      className="font-light leading-relaxed flex-1 mb-4"
                      style={{ fontSize: '12px', color: 'var(--muted)' }}
                    >
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span
                        className="font-mono"
                        style={{ fontSize: '8px', color: 'var(--muted)', letterSpacing: '1px' }}
                      >
                        {new Date(post.date).toLocaleDateString('ro-RO', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </span>
                      <span
                        className="font-semibold uppercase transition-colors group-hover:text-red"
                        style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '1px' }}
                      >
                        Citește →
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
