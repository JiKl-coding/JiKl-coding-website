import { SITE_URL } from "@/lib/constants";

export function getPersonStructuredData(locale: "cs" | "en") {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Jiří Klatovský",
    "jobTitle": "Full-stack developer",
    "url": SITE_URL,
    "image": `${SITE_URL}/og-image-${locale}.jpg`,
    "worksFor": {
      "@type": "Organization",
      "name": "JiKl-Coding",
    },
    "sameAs": [
      "https://github.com/JiKl-coding",
      "https://www.linkedin.com/in/jiří-klatovský-8605417b/",
    ],
    "description":
      locale === "cs"
        ? "Jsem Jiří Klatovský – full-stack developer. Tvořím na míru weby, webové aplikace a programy pro Windows v Reactu, Next.js, Supabase a .NET."
        : "I'm Jiří Klatovský – a full-stack developer building custom websites, web apps and Windows programs with React, Next.js, Supabase and .NET.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Prague",
      "addressCountry": "CZ",
    },
  };
}
