'use client'

import { useParams } from 'next/navigation'
import { translations } from '@/lib/i18n'
import { useEffect, useRef, useState } from 'react'
import SectionHeading, { sectionClass } from '@/components/SectionHeading'

const MeSection = () => {
  const { locale } = useParams()
  const t = translations[locale as 'cs' | 'en'] ?? translations.cs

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
      id="me"
      ref={sectionRef}
      className={sectionClass}
    >
      <SectionHeading>{t.about.title}</SectionHeading>
      <div
        className={`max-w-3xl flex flex-col gap-4 sm:text-lg leading-relaxed transition-all duration-1000 ease-out will-change-transform ${
          visible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
        }`}
      >
        {t.about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

    </section>
  )
}

export default MeSection
