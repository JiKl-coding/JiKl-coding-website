import type { ReactNode } from 'react'
import type { Testimonial } from '@/lib/testimonials'

interface ProjectCardProps {
  label: string
  badge: string
  description: string
  extra?: string
  stack: string
  visual: ReactNode
  locale: 'cs' | 'en'
  link?: { href: string; label: string }
  download?: { href: string; label: string; meta?: string; note: string; detailsHref: string; detailsLabel: string }
  testimonial?: Testimonial
}

const buttonClass = `relative overflow-hidden inline-block px-6 py-2 border border-[var(--background)] rounded cursor-pointer font-bold bg-[var(--foreground)] text-[var(--background)] transition-all duration-300 ease-in-out
  before:absolute before:inset-0 before:translate-y-full before:bg-[var(--background)]
  hover:before:translate-y-0 before:transition-transform before:duration-300
  hover:text-[var(--foreground)] hover:border-[var(--foreground)]`

export default function ProjectCard({
  label,
  badge,
  description,
  extra,
  stack,
  visual,
  locale,
  link,
  download,
  testimonial,
}: ProjectCardProps) {
  const visualBox = (
    <div className="relative w-full aspect-video overflow-hidden border border-[var(--line)] transition-transform duration-700 lg:group-hover:[transform:rotateY(12deg)]">
      {visual}
    </div>
  )

  return (
    <article className="flex flex-col lg:flex-row gap-8 lg:gap-12 lg:items-center">
      <div className="w-full lg:w-1/2 group [perspective:1000px]">
        {link ? (
          <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${link.label}: ${label}`}>
            {visualBox}
          </a>
        ) : (
          visualBox
        )}
      </div>

      <div className="w-full lg:w-1/2 flex flex-col items-start gap-4">
        <p className="text-sm opacity-70">
          <span aria-hidden="true">{'// '}</span>
          {badge}
        </p>
        <h3 className="text-2xl sm:text-3xl font-bold text-[var(--link)]">{label}</h3>
        <p className="leading-relaxed">{description}</p>
        {extra && <p className="leading-relaxed">{extra}</p>}
        <p className="text-sm opacity-70">{stack}</p>

        {link && (
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label}: ${label}`}
            className={buttonClass}
          >
            <span className="relative z-10">{link.label}</span>
          </a>
        )}

        {download && (
          <>
            {/* Plain link: next/link would prefetch the download */}
            <a href={download.href} rel="nofollow" className={buttonClass}>
              <span className="relative z-10">
                {download.label}
                {download.meta && <span className="font-normal"> · {download.meta}</span>}
              </span>
            </a>
            <p className="text-sm opacity-70">{download.note}</p>
            <a
              href={download.detailsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm underline text-[var(--link)]"
            >
              {download.detailsLabel}
            </a>
          </>
        )}

        {testimonial && (
          <figure className="border-l-2 border-[var(--link)] pl-4">
            <blockquote className="italic">{testimonial.quote[locale]}</blockquote>
            <figcaption className="mt-2 text-sm">
              {testimonial.url ? (
                <a href={testimonial.url} target="_blank" rel="noopener noreferrer" className="underline">
                  {testimonial.author}
                </a>
              ) : (
                testimonial.author
              )}
              , {testimonial.role[locale]}
            </figcaption>
          </figure>
        )}
      </div>
    </article>
  )
}
