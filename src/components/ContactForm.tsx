'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'

const schema = z.object({
  company: z.string().min(1, 'Compania este obligatorie'),
  name: z.string().min(1, 'Numele este obligatoriu'),
  email: z.string().email('Email invalid'),
  phone: z.string().optional(),
  message: z.string().optional(),
})

type FormData = z.infer<typeof schema>

interface ContactFormProps {
  showCompany?: boolean
  submitLabel?: string
}

export default function ContactForm({ showCompany = true, submitLabel = 'Trimite Mesajul' }: ContactFormProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setStatus('success')
        reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '12px',
    backgroundColor: 'white',
    border: '0.5px solid var(--border)',
    fontSize: '13px',
    color: 'var(--black)',
    outline: 'none',
    fontFamily: 'var(--font-sans)',
  }

  const labelStyle = {
    fontFamily: 'var(--font-mono)',
    fontSize: '8px',
    color: 'var(--muted)',
    letterSpacing: '2px',
    textTransform: 'uppercase' as const,
    display: 'block',
    marginBottom: '6px',
  }

  const errorStyle = {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--red)',
    marginTop: '4px',
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {showCompany && (
        <div>
          <label style={labelStyle}>Companie *</label>
          <input
            {...register('company')}
            style={inputStyle}
            placeholder="Ex: Mobila SRL"
            onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--red)' }}
            onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
          />
          {errors.company && <p style={errorStyle}>{errors.company.message}</p>}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label style={labelStyle}>Nume *</label>
          <input
            {...register('name')}
            style={inputStyle}
            placeholder="Prenume Nume"
            onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--red)' }}
            onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
          />
          {errors.name && <p style={errorStyle}>{errors.name.message}</p>}
        </div>
        <div>
          <label style={labelStyle}>Email *</label>
          <input
            {...register('email')}
            type="email"
            style={inputStyle}
            placeholder="email@companie.ro"
            onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--red)' }}
            onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
          />
          {errors.email && <p style={errorStyle}>{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label style={labelStyle}>Telefon</label>
        <input
          {...register('phone')}
          type="tel"
          style={inputStyle}
          placeholder="+40 7XX XXX XXX"
          onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--red)' }}
          onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
        />
      </div>

      <div>
        <label style={labelStyle}>Mesaj</label>
        <textarea
          {...register('message')}
          rows={5}
          style={{ ...inputStyle, resize: 'vertical' }}
          placeholder="Descrie proiectul sau întrebarea ta..."
          onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--red)' }}
          onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
        />
      </div>

      {status === 'success' && (
        <p className="font-mono text-sm" style={{ color: '#16A34A', fontSize: '12px' }}>
          ✓ Mesaj trimis! Te vom contacta în 24 de ore.
        </p>
      )}
      {status === 'error' && (
        <p style={{ ...errorStyle, fontSize: '12px' }}>
          A apărut o eroare. Încearcă din nou sau scrie-ne la hello@hausblick.ro
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full py-4 font-semibold uppercase transition-colors"
        style={{
          backgroundColor: status === 'sending' ? 'rgba(17,17,17,0.5)' : 'var(--black)',
          color: 'white',
          fontSize: '11px',
          letterSpacing: '1.5px',
          cursor: status === 'sending' ? 'not-allowed' : 'pointer',
        }}
        onMouseEnter={(e) => { if (status !== 'sending') (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--red)' }}
        onMouseLeave={(e) => { if (status !== 'sending') (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--black)' }}
      >
        {status === 'sending' ? 'Se trimite...' : submitLabel}
      </button>
    </form>
  )
}
