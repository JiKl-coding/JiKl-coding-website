import HeroSection from '@/components/HeroSection';
import MeSection from '@/components/MeSection';
import SectionHeading, { sectionClass } from '@/components/SectionHeading';
import ProjectCard from '@/components/ProjectCard';
import SkillsSection from '@/components/SkillsSection';
import ContactForm from '@/components/ContactForm';
import ServicesSection from './ServicesSection';
import Image, { type StaticImageData } from 'next/image';
import { AccountingVisual, GitToolsVisual } from '@/components/ProjectVisuals';
import { getLatestRelease, toolDetailsUrl, type ToolName, type ToolRelease } from '@/lib/downloads';
import { testimonials } from '@/lib/testimonials';
import { translations } from '@/lib/i18n';
type Translation = (typeof translations)[keyof typeof translations];

import fieldsOfMarsCs from '@/public/projects/fieldsofmars-cs.webp';
import fieldsOfMarsEn from '@/public/projects/fieldsofmars-en.webp';
import hotkeys from '@/public/projects/jikl-hotkeys.webp';
import jindrich from '@/public/projects/jindrichvosecky.webp';
import troja from '@/public/projects/trojafotbal.webp';
import valerie from '@/public/projects/valeriewendlerova.webp';
import calorinator from '@/public/projects/calorinator.webp';

const screenshot = (src: StaticImageData, alt: string) => (
  <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 530px, 100vw" className="object-cover object-left-top" />
);

const formatSize = (bytes: number) =>
  bytes < 1_000_000 ? `${Math.round(bytes / 1000)} kB` : `${Math.round(bytes / 1_000_000)} MB`;

export default async function HomePageContent({ t, locale }: { t: Translation; locale: 'cs' | 'en' }) {
  const { items, visit, download, downloadDetails } = t.projects;
  const [hotkeysRelease, gitToolsRelease] = await Promise.all([
    getLatestRelease('jikl-hotkeys'),
    getLatestRelease('git-tools'),
  ]);

  const toolDownload = (tool: ToolName, release: ToolRelease | null, note: string) => ({
    href: `/api/download/${tool}`,
    label: download,
    meta: release ? `v${release.version} · ${formatSize(release.sizeBytes)}` : undefined,
    note,
    detailsHref: toolDetailsUrl(tool),
    detailsLabel: downloadDetails,
  });

  // Ordered from the strongest project
  const projects = [
    {
      label: 'Fields of Mars',
      badge: items.fieldsOfMars.badge,
      description: items.fieldsOfMars.description,
      stack: 'React, TypeScript, Vite, Next.js, Supabase, PostgreSQL, Python',
      visual: screenshot(locale === 'cs' ? fieldsOfMarsCs : fieldsOfMarsEn, 'Fields of Mars'),
      link: { href: `https://www.fieldsofmars.net/${locale}`, label: items.fieldsOfMars.cta },
    },
    {
      label: items.accounting.title,
      badge: items.accounting.badge,
      description: items.accounting.description,
      stack: 'React, TypeScript, Vite, Supabase, PostgreSQL, .NET, AI',
      visual: <AccountingVisual steps={items.accounting.steps} />,
    },
    {
      label: 'Calorinator',
      badge: items.calorinator.badge,
      description: items.calorinator.description,
      stack: 'Next.js, React, TypeScript, Tailwind CSS, Supabase, Prisma, AI',
      visual: screenshot(calorinator, 'Calorinator'),
      link: { href: 'https://www.calorinator.eu', label: visit },
    },
    {
      label: 'jikl-hotkeys',
      badge: items.hotkeys.badge,
      description: items.hotkeys.description,
      extra: items.hotkeys.extra,
      stack: 'C#, .NET, Windows Forms, CLI',
      visual: screenshot(hotkeys, 'jikl-hotkeys'),
      download: toolDownload('jikl-hotkeys', hotkeysRelease, items.hotkeys.install),
    },
    {
      label: 'TJ Sokol Troja',
      badge: items.troja.badge,
      description: items.troja.description,
      stack: 'Next.js, React, TypeScript, Tailwind CSS, Supabase, Prisma',
      visual: screenshot(troja, 'TJ Sokol Troja'),
      link: { href: 'https://www.trojafotbal.cz', label: visit },
      testimonial: testimonials.troja,
    },
    {
      label: 'Valerie Fitness',
      badge: items.valerie.badge,
      description: items.valerie.description,
      stack: 'Next.js, React, TypeScript, Tailwind CSS',
      visual: screenshot(valerie, 'Valerie Fitness'),
      link: { href: 'https://www.valeriefitness.cz', label: visit },
      testimonial: testimonials.valerie,
    },
    {
      label: 'Jindřich Vosecký',
      badge: items.jindrich.badge,
      description: items.jindrich.description,
      stack: 'HTML, CSS, JavaScript, jQuery',
      visual: screenshot(jindrich, 'Jindřich Vosecký'),
      link: { href: 'https://www.jindrichvosecky.com', label: visit },
      testimonial: testimonials.jindrich,
    },
    {
      label: 'git-tools',
      badge: items.gitTools.badge,
      description: items.gitTools.description,
      stack: 'Bash, PowerShell',
      visual: <GitToolsVisual comments={items.gitTools.terminal} />,
      download: toolDownload('git-tools', gitToolsRelease, items.gitTools.install),
    },
  ];

  return (
    <main className="max-w-6xl mx-auto mt-[100px] overflow-x-clip">
      <HeroSection t={t.hero} />
      <MeSection />
      <ServicesSection />
      <SkillsSection />

      <section id="projects" className={sectionClass}>
        <SectionHeading>{t.nav.projects}</SectionHeading>
        <div className="flex flex-col gap-16">
          {projects.map((p) => (
            <ProjectCard key={p.label} {...p} locale={locale} />
          ))}
        </div>
      </section>

      <ContactForm />
    </main>
  );
}
