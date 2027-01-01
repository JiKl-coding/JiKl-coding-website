import SectionHeading, { sectionClass } from '@/components/SectionHeading'
import { googleReviewsUrl, testimonials } from '@/lib/testimonials'
import type { translations } from '@/lib/i18n'

interface TestimonialsSectionProps {
  t: (typeof translations)['cs' | 'en']['testimonials']
  locale: 'cs' | 'en'
}

export default function TestimonialsSection({ t, locale }: TestimonialsSectionProps) {
  return (
    <section id="testimonials" className={sectionClass}>
      <SectionHeading>{t.title}</SectionHeading>

      <ul className="grid md:grid-cols-2 gap-x-12 gap-y-10">
        {testimonials.map(({ author, role, quote }) => (
          <li key={author}>
            <figure className="flex flex-col gap-3 border-l-2 border-[var(--link)] pl-5">
              <div role="img" aria-label={t.rating} className="text-[var(--link)] tracking-widest">
                ★★★★★
              </div>
              <blockquote className="text-sm sm:text-base leading-relaxed">{quote[locale]}</blockquote>
              <figcaption>
                <span className="font-bold">{author}</span>
                <span className="block text-sm opacity-70">
                  <span aria-hidden="true">{'// '}</span>
                  {role[locale]}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-sm">
        <span className="opacity-70">{t.source}</span>
        {googleReviewsUrl && (
          <>
            {' '}
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-[var(--link)]"
            >
              {t.link}
            </a>
          </>
        )}
      </p>
    </section>
  )
}
