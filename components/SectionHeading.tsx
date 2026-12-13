import type { ReactNode } from 'react'

/** Shared layout of the home page sections. */
export const sectionClass = 'px-6 py-16 border-t border-[var(--line)] scroll-mt-[100px]'

export default function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-8 text-2xl font-bold lowercase underline underline-offset-8 decoration-2">
      <span aria-hidden="true" className="text-[var(--link)]">{'## '}</span>
      {children}
    </h2>
  )
}
