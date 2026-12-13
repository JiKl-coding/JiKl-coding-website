import type { Metadata } from "next";

import { SITE_URL as SERVER_URL } from "@/lib/constants";

const APP_NAME = "JiKl-Coding";

type Locale = "cs" | "en";

type MetadataLocaleContent = {
  title: string;
  description: string;
  keywords: string;
  locale: string;
};

const metadataByLocale: Record<Locale, MetadataLocaleContent> = {
  cs: {
    title: "JiKl-Coding | Tvořím weby i aplikace",
    description:
      "Jsem Jirka, full-stack developer z Prahy. Tvořím na míru weby, webové aplikace a programy pro Windows – v Reactu, Next.js, TypeScriptu a .NET.",
    keywords:
      "Jiří Klatovský, Jirka Klatovský, Klatovský, Fields of Mars, Calorinator, jikl-hotkeys, Trojafotbal, Jindrichvosecky, webový design, programátor, vývoj webu, webové stránky, React, Next.js, Tailwind, TypeScript, Supabase, .NET, Progress ABL, moderní aplikace, JiKl-Coding, JiKl Coding, JiKl, software vývoj, vytvořím web, vytvořím aplikaci, backend, frontend, full-stack",
    locale: "cs_CZ",
  },
  en: {
    title: "JiKl-Coding | I build websites and apps",
    description:
      "I'm Jirka, a full-stack developer from Prague. I build custom websites, web apps and Windows programs with React, Next.js, TypeScript and .NET.",
    keywords:
      "Jiri Klatovsky, Jirka Klatovsky, Klatovsky, Fields of Mars, Calorinator, jikl-hotkeys, Trojafotbal, Jindrichvosecky, web design, developer, web development, websites, React, Next.js, Tailwind, TypeScript, Supabase, .NET, Progress ABL, modern apps, JiKl-Coding, JiKl Coding, JiKl, software engineering, create web, create application, backend, frontend, full-stack",
    locale: "en_US",
  },
};

export function getLocalizedMetadata(locale: Locale): Metadata {
  const content = metadataByLocale[locale] ?? metadataByLocale.cs;
  const url = `${SERVER_URL}/${locale}`;
  const ogImage = `${SERVER_URL}/og-image-${locale}.jpg`;

  return {
    title: content.title,
    description: content.description,
    keywords: content.keywords,
    metadataBase: new URL(SERVER_URL),
    alternates: {
      canonical: url,
      languages: {
        cs: `${SERVER_URL}/cs`,
        en: `${SERVER_URL}/en`,
      },
    },
    openGraph: {
      title: content.title,
      description: content.description,
      url,
      siteName: APP_NAME,
      type: "website",
      locale: content.locale,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: content.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.title,
      description: content.description,
      images: [ogImage],
    },
    authors: [
      { name: "Jiří Klatovský – JiKl-Coding", url: SERVER_URL },
    ],
    publisher: "Jiří Klatovský – JiKl-Coding",
    creator: "Jiří Klatovský – JiKl-Coding",
  };
}
