'use client'

import type { ReactNode } from 'react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'

// next-themes sets the theme with an inline script, which only has to run in the server HTML.
// When the layout mounts again in the browser (language switch), React warns about executable scripts,
// so there it gets a non-executable type.
const scriptProps = typeof window === 'undefined' ? undefined : { type: 'application/json' }

export default function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem scriptProps={scriptProps}>
      {children}
    </NextThemesProvider>
  )
}
