type Localized = { cs: string; en: string }

export type Testimonial = {
  quote: Localized
  author: string
  role: Localized
  /** Link to the original review, e.g. on Google. */
  url?: string
}

/** Real client quotes, published only with the author's consent. A project without an entry shows none. */
export const testimonials: Partial<Record<'troja' | 'valerie' | 'jindrich', Testimonial>> = {}
