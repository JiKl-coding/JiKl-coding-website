# jikl-next — project knowledge: jikl-coding.com

Detailed notes for the `jikl-next` agent. Summary lives in `.claude/agents/jikl-next.md` → *Project Knowledge*.
Last full study: 2026-11-15 (commit `73795a7`).

## What it is
Personal portfolio + freelance business site of Jiří "Jirka" Klatovský (JiKl-Coding), https://jikl-coding.com.
One-page site (hero → about → services → tech-stack → projects → contact form) + two legal pages. CS + EN.
Repo: `github.com/JiKl-coding/JiKl-coding-website`, deployed on Vercel. Commit messages are short, mostly Czech.

## Stack (actual — differs from the template defaults)
- Next.js **16.4** (App Router, Turbopack), React 19.3, TypeScript 5.9 strict (TS 7 not supported by Next yet), Tailwind **v4** (`@import "tailwindcss"`, `@plugin "@tailwindcss/typography"`), PostCSS.
- **No Supabase, no Prisma, no database, no auth.** Skills `nextjs-supabase` / `nextjs-prisma` are irrelevant here.
- `next-themes` (class attribute, `defaultTheme="light"`, `enableSystem`) for dark/light.
- `resend` 6 for the contact form email. `react-markdown` for legal pages. `react-icons`, `clsx`.
- `@jikl/lib` was **removed 2026-11-15** (replaced per `nextjs-seo` §6). GA + consent bar = `components/analytics/Analytics.tsx` (server env `GA_TRACKING_ID` passed as `gaId` prop, labels from `translations.*.cookieBar`; localStorage key `cookie_consent` = `"true"`/`"false"` kept from the old lib; GA script loads only after accept — no Consent Mode). JSON-LD rendered via `components/seo/JsonLd.tsx` (escapes `<`).
- `next-sitemap` runs on `postbuild` and writes `public/sitemap.xml`, `public/sitemap-0.xml`, `public/robots.txt` (these are committed, regenerated on every build).
- Font: JetBrains Mono via `next/font/google` → `--font-jetbrains`, monospace everywhere.
- Scripts: `npm run dev | build | start | lint` (`eslint .` — `next lint` no longer exists in Next 16). No tests. Verify with `npm run lint && npx tsc --noEmit && npm run build`.
- ESLint 9 (latest 9.x; ESLint 10 not supported by eslint-config-next yet) with native flat config `eslint.config.mjs` (`eslint-config-next/core-web-vitals` + `/typescript`, ignores `scripts/**`). It includes the React-Compiler `react-hooks` rules: no synchronous `setState` in an effect body → use `useSyncExternalStore` for client-only/browser values (see `ToggleButton` mounted flag, `Analytics` consent store).
- `@types/node` ^22 = Node 22 on Vercel (Next 16 needs Node ≥ 20.9).

## Layout
```
app/layout.tsx                 root: only `metadata` (from lib/constants env) + returns <>{children}</> (no <html>!)
app/[locale]/layout.tsx        real <html lang>/<body>, ThemeProvider, Header, Footer, <Analytics>, <JsonLd> Person; generateStaticParams cs/en; notFound for others
app/[locale]/page.tsx          → <HomePageContent t={translations[locale]} />
app/[locale]/privacy-policy    reads public/<locale>/docs/{gdpr|privacy-policy}.md via fs, renders with ReactMarkdown in .prose
app/[locale]/terms-of-service  reads public/<locale>/docs/{obchodni-podminky|terms-of-service}.md
app/api/send-email/route.ts    POST {name,email,message,website(honeypot)} → validate + escapeHtml → Resend (RESEND_FROM → RESEND_TO, replyTo = sender); checks Resend's `{ error }` result
components/HomePageContent.tsx server; holds the `projects` array (label, image import, href, layout flag, i18n texts) + sr-only SEO text
components/{Hero,Me,Services,Skills}Section.tsx, ProjectCard.tsx (server component, 3D tilt on hover), ContactForm.tsx
components/partials/{Header,Footer,HeaderToggle,ToggleButton}.tsx
lib/i18n.ts                    single `translations = { cs, en } as const` object (NOT JSON dictionaries)
lib/seo/metadata.ts            getLocalizedMetadata(locale) — title/desc/keywords/OG/Twitter/canonical/alternates; uses SITE_URL
lib/seo/structuredData.ts      getPersonStructuredData(locale) — Person JSON-LD
lib/constants/index.ts         APP_NAME / APP_DESCRIPTION / SERVER_URL from NEXT_PUBLIC_* env
proxy.ts                       (Next 16 name for middleware) locale redirect (cookie NEXT_LOCALE → Accept-Language → 'cs')
public/jikl.webp (hero), public/projects/*.webp, public/og-image-{cs,en}.jpg
```

## i18n (project-specific, not the `nextjs-i18n` skill pattern)
- Route segment is **`[locale]`** (not `[lang]`), locales `cs` (default) / `en`, type is just `"cs" | "en"` repeated inline.
- Client components read the locale via `useParams()` and index `translations[locale] ?? translations.cs` directly.
- Language switch (`ToggleButton`): sets `NEXT_LOCALE` cookie + localStorage `lang`, `router.push` to swapped prefix.
- Keys: hero, about, nav, services (+`cta`), projects, contact, contactForm, cookieBar, footer (+`privacy`). Remaining inline ternaries `locale === 'cs' ? … : …`: Header aria-labels, ToggleButton cze/eng — move into `lib/i18n.ts` when touched.

## Theming (project-specific)
- Tokens in `app/globals.css`: `--background`, `--foreground`, `--link`, `--cookies`; `.dark` overrides (next-themes class). No `prefers-color-scheme` media query (removed — it broke the light theme for dark-OS users). Used as `bg-[var(--background)]` etc.
- There is **no `@theme inline` mapping**, so classes like `text-muted-foreground`, `bg-card`, `border-border`, `text-primary`, `bg-background` used in components are **no-ops**.
- Hardcoded colors still exist (`text-white`, `text-gray-200`, `bg-black/15`, `shadow-gray-500/40`, SkillsSection `bg-white dark:bg-gray-800 text-gray-900 dark:text-white`).
- Theme toggle writes `THEME` cookie + localStorage, but next-themes itself drives the class.
- No global `cursor: pointer` base rule yet; buttons add `cursor-pointer` manually.
- Signature button style: bordered button with a sliding `before:` fill (`before:translate-x-[-100%]` / `translate-y` → `hover:before:translate-0`) and text inside `<span className="relative z-10">`. Reuse it for new buttons.
- Look = variant B "editor" (owner's choice 2026-12-13): one left edge, `max-w-6xl`, thin `--line` borders instead of boxes and shadows, underlined lowercase `## ` headings, `// ` badges. New sections: `SectionHeading` + `sectionClass` from `components/SectionHeading.tsx`. Reveal animation = IntersectionObserver + `translate-x-10 opacity-0 → translate-x-0 opacity-100`.
- Header auto-hides after 3 s of no scroll/click (unless mobile menu open).

## Adding a portfolio project (recurring task)
Order = strongest project first (owner's wish 2026-12-13).
1. Screenshot → `public/projects/<name>.webp` (shown 16:9, cropped from the top left).
2. `lib/i18n.ts`: `projects.items.<key>.{badge, description}` in **both** cs and en.
3. `components/HomePageContent.tsx`: entry in `projects` with `stack`, `visual` and optionally `link`, `download`, `extra`.
- Private projects: no link, no client names or data, neutral illustration (`components/ProjectVisuals.tsx`, tokens `--panel` / `--panel-text`). The accounting card covers Dokli + obchodniKancelar.
- Testimonials: own section between Projects and Contact (`components/TestimonialsSection.tsx`, data in `lib/testimonials.ts`). Real Google reviews only, original Czech wording, shortened names ("Jindřich V."), EN is marked as translated. `googleReviewsUrl` empty = link hidden. No Review JSON-LD (Google ignores self-serving reviews).

## Tool downloads (jikl-hotkeys, git-tools)
`/api/download/<tool>` redirects (302) to the newest zip in the public repo `JiKl-coding/jikl-tools`; version and size on the card come from the same `lib/downloads.ts` (cached 1 h, so the home page is ISR). The repo is shared by all tools, so never use `releases/latest`: versions are read from tags `<tool>/v*`. GitHub unavailable → redirect to the releases page. A new tool = one line in `TOOLS`.

## OG images
`public/og-image-{cs,en}.jpg` (1200×630): hero photo right, JetBrains Mono text on `#010a02`. The `proxy.ts` matcher must exclude them; other files directly in `public/` get a locale redirect.

## Public address
`SITE_URL` in `lib/constants` = `https://www.jikl-coding.com` (bare domain 308 → www); the same value is in `next-sitemap.config.js`.

## Env vars (`.env`, gitignored; same set on Vercel)
`NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_APP_DESCRIPTION`, `NEXT_PUBLIC_SERVER_URL`, `RESEND_API_KEY`, `RESEND_FROM`, `RESEND_TO`, `GA_TRACKING_ID`. Vercel: `RESEND_API_KEY` is Sensitive in Production/Preview (Config in Development); Resend key `jikl-coding-website` = sending_access scoped to the jikl-coding.com domain (rotated 2026-12-22). Locally `RESEND_API_KEY` is a jh:// reference in `.env` (jikl-hotkeys vault, project `jikl-coding`); run `npm run dev:jh` (`jh run --env .env -- next dev`, extra args pass through). Next loads `.env` itself but does not override the value injected by `jh run`. `GA_TRACKING_ID` stays plain (public). Vercel CLI is linked (`.vercel/`; do not keep the `.env.local` OIDC token it creates). Resend CLI (`resend`) is logged in on this PC.

## Build on Windows: drive J: is exFAT
Since Next 16 (Turbopack) `npm run build` works directly on J:. Under Next 15 (webpack) it failed with `EISDIR: illegal operation on a directory, readlink '…'` (webpack + exFAT) — if a webpack build is ever needed again, build from an NTFS copy (`robocopy <project> <scratchpad>\build /MIR /XD .git .next .claude`).
Pages are SSG → rendered HTML is in `.next/server/app/{cs,en,…}.html` (handy for comparing `<head>`).

## Claude Code gotcha
Git operations that delete+recreate `.claude/` (rebase, checkout across commits adding it) fail with *Permission denied* while a Claude Code session is running — the session holds a handle on `.claude/`, Windows leaves it delete-pending. Avoid touching `.claude/` via git during a session; if it happens, restart the session and run `git checkout -- .claude`.

## Upgraded 2026-11-15
Next 15.3 → 16.4.5, eslint-config-next 16, resend 4 → 6, React 19.3, Tailwind 4.3, TS 5.9, eslint 9.39; removed `cookies-next`, `@eslint/eslintrc`. Lockfile resolved with `--before` (7-day cutoff). Dependabot alerts fixed 2026-12-22: typescript-eslint 8.76 (minimatch 11), cross-spawn 7.1.2, `overrides` pins `postcss-selector-parser` 6.1.6 under `@tailwindcss/typography` (drop it once typography ships a fix).

## Fixed 2026-11-15
Middleware redirect loop for non-cs/en Accept-Language (now validated + exact `/cs` or `/cs/` prefix match); HTML injection / no validation in send-email; dark media query overriding light theme; stale cookbook image + i18n keys; hardcoded Footer/ContactForm/Services/cookie strings → i18n.

## Remaining notes
- `components/ThemeProvider.tsx` wraps next-themes 0.4.6 to silence React's script-tag warning on language switch (theme script gets a non-executable type in the browser).
- Footer shows only the country; the full registered office must stay in the terms (§ 435 občanský zákoník: name and registered office have to be on the website). The footer link names it.
- `globals.css` is imported in both `app/layout.tsx` and `app/[locale]/layout.tsx`; root `metadata` (env-based) and `getLocalizedMetadata` (`SITE_URL`) duplicate each other.
- Legal `.md` files sit in `public/`, so they are also served raw at `/cs/docs/gdpr.md` etc. Legal texts are dated — update dates when editing them (see commit `cadf5b1`). Privacy texts mention GA consent — keep in sync with `Analytics.tsx`.
- Cookie choice can be changed via the footer button (`resetConsent` in `Analytics.tsx`; `_ga*` cookies are deleted whenever there is no consent).
- Legal texts (both languages, last revision 2026-12-13) list every processor and cookie: Resend, Google Workspace, GA, Vercel, GitHub downloads. A new service or cookie = update `gdpr.md` + `privacy-policy.md` and the date. No `remark-gfm`, so no Markdown tables there.
- `AGENTS.md` is generated by `next dev`, keep it committed.
- `.github/` = Copilot mirror of agent + skills (`jikl-agents.lock.json`), plus `dependabot.yml` + `workflows/claude.yml` (jikl-admin, added on remote). Sync agent: `node scripts/agent-converter/agent-convert.mjs --from claude --to copilot`.
