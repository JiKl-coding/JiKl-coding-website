import Image from 'next/image'
import heroPhoto from '@/public/jikl.webp'
import type { translations } from '@/lib/i18n'

type HeroTexts = (typeof translations)[keyof typeof translations]['hero']

export default function HeroSection({ t }: { t: HeroTexts }) {
  return (
    <section
      id="hero"
      className="px-6 py-8 lg:py-16 grid lg:grid-cols-[1.15fr_1fr] gap-8 items-center scroll-mt-[100px]"
    >
      <div className="relative h-80 sm:h-[26rem] lg:order-2">
        <Image
          src={heroPhoto}
          alt="Jiří Klatovský"
          fill
          preload
          sizes="(min-width: 1024px) 500px, 100vw"
          className="object-cover object-[center_12%]"
        />
      </div>
      <div>
        <h1 className="mb-6 text-3xl sm:text-[2.75rem] font-bold leading-tight">{t.title}</h1>
        <p className="text-lg opacity-80">{t.description}</p>
      </div>
    </section>
  )
}
