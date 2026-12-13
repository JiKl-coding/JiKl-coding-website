'use client'

import { useParams } from 'next/navigation'
import { translations } from '@/lib/i18n'
import { useEffect, useRef, useState } from 'react'
import SectionHeading, { sectionClass } from '@/components/SectionHeading'

const ServicesSection = () => {
  const { locale } = useParams()
  const t = translations[locale as 'cs' | 'en']?.services ?? translations.cs.services

  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.2 }
    )

    const current = sectionRef.current
    if (current) observer.observe(current)

    return () => {
      if (current) observer.unobserve(current)
    }
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      className={sectionClass}
    >
      <SectionHeading>{t.subtitle}</SectionHeading>

      <ul className="grid md:grid-cols-2 gap-x-12 text-sm sm:text-base">
        {t.items.map((item, idx) => (
          <li
            key={idx}
            className={`flex gap-3 items-start py-3 border-b border-[var(--line)] transition-all duration-1000 ease-out ${
              visible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
            }`}
          >
            <span aria-hidden="true">{item.slice(0, item.indexOf(' '))}</span>
            <span>{item.slice(item.indexOf(' ') + 1)}</span>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-sm max-w-2xl">
        {t.contactNote}
      </p>

      {/* Contact button */}
      <div className="mt-8">
        <a
          href="#contact"
          className="relative overflow-hidden px-6 py-2 border border-[var(--background)] rounded cursor-pointer font-bold bg-[var(--foreground)] text-[var(--background)] transition-all duration-300 ease-in-out
                     before:absolute before:inset-0 before:translate-y-full before:bg-[var(--background)]
                     hover:before:translate-y-0 before:transition-transform before:duration-300
                     hover:text-[var(--foreground)] hover:border-[var(--foreground)]"
        >
          <span className="relative z-10">
            {t.cta}
          </span>
        </a>
      </div>

    </section>
    
  )
}

export default ServicesSection
