type Localized = { cs: string; en: string }

export type Testimonial = {
  /** Shortened names only, no full surnames. */
  author: string
  role: Localized
  /** `cs` is the original wording ("[…]" marks a cut), `en` is our translation. */
  quote: Localized
}

/** Share link of the Google Business Profile. While empty, the link under the quotes is hidden. */
export const googleReviewsUrl = 'https://share.google/ZHorrvvbAHVT0NGUM'

/** Real Google reviews, all rated 5 stars. */
export const testimonials: Testimonial[] = [
  {
    author: 'Michaela D.',
    role: {
      cs: 'účetní · aplikace na vytěžování faktur',
      en: 'accountant · invoice data extraction app',
    },
    quote: {
      cs: 'Od pana Klatovského jsem si nechala vyvinout aplikaci na vytěžování faktur (jsem účetní). Jeho profesionální a proaktivní přístup mě naprosto ohromil. Nic není problém, splní i ten nejbláznivější nápad a je tady pro mě kdykoliv to hoří. Rozhodně doporučuji! :-)',
      en: 'I had Mr. Klatovský develop an app for extracting data from invoices (I am an accountant). His professional and proactive approach absolutely amazed me. Nothing is a problem, he makes even the craziest idea happen and he is there for me whenever something is on fire. I definitely recommend him! :-)',
    },
  },
  {
    author: 'Matěj K.',
    role: {
      cs: 'interní podnikový software',
      en: 'internal company software',
    },
    quote: {
      cs: 'Úžasný profesionál. Skvělý proaktivní přístup a naprosto hladký průběh spolupráce. S vytvořeným interním podnikovým softwarem jsme moc spokojeni. Mohu vřele doporučit.',
      en: 'An amazing professional. Great proactive approach and a completely smooth collaboration. We are very happy with the internal company software he created. I can warmly recommend him.',
    },
  },
  {
    author: 'TJ Sokol Troja',
    role: {
      cs: 'fotbalový oddíl · klubový web',
      en: 'football club · club website',
    },
    quote: {
      cs: 'Skvělý web pro náš fotbalový oddíl za výbornou cenu. Perfektní lidský přístup i následný servis. Spolupráci určitě doporučujeme.',
      en: 'A great website for our football club at an excellent price. Perfect human approach and follow-up service. We definitely recommend working with him.',
    },
  },
  {
    author: 'Jindřich V.',
    role: {
      cs: 'režisér · web s portfoliem',
      en: 'director · portfolio website',
    },
    quote: {
      cs: 'Spolupráce s ním je naprosto bezproblémová, jak z hlediska rychlosti a efektivity práce, tak z hlediska samotné komunikace […] Mohu jedině doporučit a sám v budoucnu plánuji další spolupráci.',
      en: 'Working with him is completely trouble-free, both in terms of the speed and efficiency of the work and in terms of the communication itself […] I can only recommend him, and I am planning to work with him again in the future.',
    },
  },
]
