interface TestimonialCardProps {
  quote: string
  name: string
  location: string
  stars: number
}

export default function TestimonialCard({ quote, name, location, stars }: TestimonialCardProps) {
  return (
    <div
      className="p-8"
      style={{
        borderLeft: '3px solid var(--red)',
        backgroundColor: 'white',
      }}
    >
      <div className="flex gap-px mb-4">
        {Array.from({ length: stars }).map((_, i) => (
          <span key={i} style={{ color: 'var(--red)', fontSize: '14px' }}>★</span>
        ))}
      </div>
      <p
        className="font-light italic mb-6 leading-relaxed"
        style={{ fontSize: '16px', color: 'var(--black)' }}
      >
        &ldquo;{quote}&rdquo;
      </p>
      <div>
        <span
          className="font-mono font-bold uppercase block"
          style={{ fontSize: '12px', color: 'var(--red)', letterSpacing: '1px' }}
        >
          {name}
        </span>
        <span
          className="font-mono"
          style={{ fontSize: '8px', color: 'var(--muted)', letterSpacing: '1.5px' }}
        >
          {location}
        </span>
      </div>
    </div>
  )
}
