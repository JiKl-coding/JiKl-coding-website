---
name: jikl-project-baseline
description: The quality baseline every new JiKl web project (Vite or Next.js) gets from day one, and that existing projects adopt step by step — ESLint boundaries between features (imports only through a feature's index.ts, no-restricted-imports with regex, no extra dependency), purity rules for a domain/engine layer (no React/Supabase/DOM imports, no Date.now/Math.random), file size as a signal not a hard limit (split by responsibility; lint:size report-only config), knip for unused files/exports/deps, generated Supabase database types instead of hand-written row schemas, Sentry (EU region, no PII, no IPs, source maps from CI) with a thin logger and React error boundaries, docs/README.md as an index and ARCHITECTURE.md as a size-limited map, and vercel.json cache headers. Use when scaffolding a project, setting up lint/CI quality tooling, adding error monitoring, deciding how to split files, or reviewing project structure.
---

# Project baseline

Set this up when creating a project (`vite-project-structure`, `jikl-new-project`); in an existing project adopt the pieces one at a time, each in its own change. Detect and match what the project already has (another monitoring tool, another lint setup).

## 1. File size: split by responsibility, not by line count

- A file holds **one responsibility**: a component with its local helpers, a store, an API module of one domain. Small related functions belong in **one** module.
- A separate micro-file only when **several places use it**. Two hundred files of 10 lines are harder to navigate than twenty of 100.
- Limits are a **"stop and think" signal**, not a rule to satisfy: ~300 lines per file, ~150 per component, ~50 per function. Over the signal: is there a second responsibility hiding? If not, leave it.
- The signal is reported by `lint:size` (§4) and never fails CI.

## 2. Boundaries between features

Code grouped by feature (`src/features/<name>/…` or `app/(feature)` + `components/<feature>`); another feature imports only its public `index.ts`. Enforced with core ESLint, no plugin:

```js
// eslint.config.js (flat config)
import fs from "node:fs";

const features = fs.existsSync("src/features") ? fs.readdirSync("src/features") : [];
const deepImport = (except) => ({
  regex: `^@/features/(?!${except ? `${except}/` : ""})[^/]+/.+`,
  message: "Import another feature only through its index.ts.",
});

export default [
  // …the project's base config
  { files: ["src/**/*.{ts,tsx}"], ignores: ["src/features/**"],
    rules: { "no-restricted-imports": ["error", { patterns: [deepImport()] }] } },
  ...features.map((f) => ({
    files: [`src/features/${f}/**/*.{ts,tsx}`],
    rules: { "no-restricted-imports": ["error", { patterns: [deepImport(f)] }] },
  })),
];
```

## 3. A pure domain / engine layer (when the project has one)

Business rules, game engines, calculations: plain TypeScript, deterministic, testable without a browser.

```js
{ files: ["src/domain/**/*.ts"],   // or packages/engine/**
  rules: {
    "no-restricted-imports": ["error", { patterns: [
      { group: ["react", "react-*", "@supabase/*", "@tanstack/*", "@/api/*", "@/lib/supabase*"],
        message: "The domain layer stays pure." } ] }],
    "no-restricted-globals": ["error", "window", "document", "localStorage", "fetch"],
    "no-restricted-properties": ["error",
      { object: "Date", property: "now", message: "Pass time in as an argument." },
      { object: "Math", property: "random", message: "Pass a seeded RNG in." }],
  } }
```

## 4. `lint:size` (report only)

```js
// eslint.size.config.js – separate config, warnings only
import tseslint from "typescript-eslint";
export default [
  { ignores: ["**/*.test.*", "**/*.spec.*", "**/__tests__/**", "**/*.gen.*", "**/database.types.ts", "dist/**"] },
  { files: ["**/*.{ts,tsx}"], languageOptions: { parser: tseslint.parser },
    rules: {
      "max-lines": ["warn", { max: 300, skipBlankLines: true, skipComments: true }],
      "max-lines-per-function": ["warn", { max: 50, skipBlankLines: true, skipComments: true }],
    } },
  { files: ["**/*.tsx"], rules: { "max-lines-per-function": ["warn", { max: 150, skipBlankLines: true, skipComments: true }] } },
];
```

`"lint:size": "eslint -c eslint.size.config.js ."` — not part of `lint`, not in CI as a gate.

## 5. knip (unused files, exports, dependencies)

`"knip": "npx -y knip@<pinned version>"` (version per `jikl-dependency-updates`) and a `knip.json`:

```json
{ "$schema": "https://unpkg.com/knip@5/schema.json",
  "entry": ["src/main.tsx", "src/routes/**/*.tsx"],
  "project": ["src/**/*.{ts,tsx}"],
  "ignore": ["src/routeTree.gen.ts", "src/lib/database.types.ts"] }
```

(Next.js: knip detects the App Router entries itself.) Run it before larger refactors and periodically; delete what it finds or add a justified `ignore`.

## 6. Generated database types

`supabase gen types typescript --linked > src/lib/database.types.ts` (Next: `lib/database.types.ts`; plus the copy Edge Functions import). Script `"db:types"`; regenerate with every migration. Clients are typed with `Database`; **no hand-written** `RowSchema` + interface + column list + mapper per table. Zod stays for inputs. Details: `vite-data-layer` / `nextjs-supabase`.

## 7. Errors: Sentry + thin logger + error boundaries

- **Sentry** project in the **EU data region** (DSN host `*.de.sentry.io`). `sendDefaultPii: false`; turn on "Prevent storing of IP addresses" in the project settings and drop `user.ip_address` in `beforeSend`; never attach emails/names — at most an internal user id.
- Vite: `@sentry/react` initialized in `main.tsx` (DSN from `VITE_SENTRY_DSN`, environment, release = commit SHA); `@sentry/vite-plugin` uploads source maps at build when `SENTRY_AUTH_TOKEN` is set (Vercel env var, **not** `VITE_`-prefixed) and deletes them from `dist` afterwards. Next: `@sentry/nextjs` with `withSentryConfig`.
- **Thin logger** `src/lib/log.ts`: `log.info/warn/error(message, context?)` → console in dev, `Sentry.captureException` / breadcrumbs in prod. Code calls the logger, never Sentry directly.
- **Error boundaries:** one at the root (`Sentry.ErrorBoundary` or the router's root `errorComponent`) with a friendly fallback + "reload", and per route/feature where a crash shouldn't take down the whole screen. Next: `app/error.tsx` + `app/global-error.tsx`.
- Expected errors (validation, 4xx) are not reported as exceptions.

## 8. Docs

- **`docs/README.md`** — the index: what each doc is for, one line each.
- **`docs/ARCHITECTURE.md`** — the **map**: parts of the system, data flow, contracts between parts, where things live. Keep it under ~30 KB; details go to topic docs linked from it, history goes to git.
- Agent knowledge lives in `docs/agents/` (see the agents' "map, not diary" rule).

## 9. `vercel.json` cache headers

Hashed build assets immutable for a year, other static media a week with revalidation, `index.html` / service worker `no-cache` — the exact block is in `vite-performance` ("Network and caching"). Next.js sets headers for `/_next/static` itself; add rules only for your own `public/` media.

## Checklist for a new project

- [ ] feature boundaries + (if any) domain purity rules in `eslint.config.js`
- [ ] `lint:size` (report only) and `knip` scripts
- [ ] `db:types` script, typed clients, no hand-written row schemas
- [ ] Sentry (EU, no PII/IP, source maps via `SENTRY_AUTH_TOKEN`), `lib/log.ts`, root + route error boundaries
- [ ] `docs/README.md` + `docs/ARCHITECTURE.md` (map, < ~30 KB)
- [ ] `vercel.json` cache headers
- [ ] `npm run lint` and `npm run build` pass
