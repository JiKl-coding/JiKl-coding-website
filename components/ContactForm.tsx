'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { translations } from '@/lib/i18n'
import SectionHeading, { sectionClass } from '@/components/SectionHeading'

export default function ContactForm() {
  const { locale } = useParams()
  const t = translations[locale as 'cs' | 'en'] ?? translations.cs

  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (res.ok) setStatus('sent')
      else throw new Error('Email not sent')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className={sectionClass}>
      <SectionHeading>{t.nav.contact}</SectionHeading>
      <form onSubmit={handleSubmit} className="max-w-3xl flex flex-col gap-4">
        <input
          type="text"
          name="name"
          placeholder={t.contactForm.name}
          value={form.name}
          onChange={handleChange}
          required
          className="p-3 rounded border border-[var(--foreground)]/90"
        />
        <input
          type="email"
          name="email"
          placeholder={t.contactForm.email}
          value={form.email}
          onChange={handleChange}
          required
          className="p-3 rounded border border-[var(--foreground)]/90"
        />
        <textarea
          name="message"
          placeholder={t.contactForm.message}
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
          className="p-3 rounded border border-[var(--foreground)]/90"
        />
        {/* Honeypot – hidden from people, bots fill it in */}
        <input
          type="text"
          name="website"
          value={form.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <p className="text-sm opacity-70">
          {t.contactForm.privacyNote}{' '}
          <Link href={`/${locale}/privacy-policy`} className="underline">
            {t.footer.privacy}
          </Link>
        </p>
        <button
          type="submit"
          className="relative overflow-hidden self-start px-6 py-2 font-semibold border rounded cursor-pointer bg-[var(--foreground)] text-[var(--background)] border-[var(--background)] transition-all duration-300 ease-in-out
                     before:absolute before:inset-0 before:translate-y-[-100%] before:bg-[var(--background)]
                     hover:before:translate-y-0 before:transition-transform before:duration-300
                     hover:text-[var(--foreground)] hover:border-[var(--foreground)]"
          disabled={status === 'sending'}
        >
          <span className="relative z-10">
            {status === 'sending' ? t.contactForm.sending : t.contactForm.send}
          </span>
        </button>
        {status === 'sent' && <p className="text-[var(--link)]">{t.contactForm.sent}</p>}
        {status === 'error' && <p className="text-[var(--link)]">{t.contactForm.error}</p>}
      </form>
    </section>
  )
}