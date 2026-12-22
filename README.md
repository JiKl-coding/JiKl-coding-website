This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Secrets (jikl-hotkeys)

Secrets are not stored in `.env` as plain text. `RESEND_API_KEY` lives in the jikl-hotkeys vault (project `jikl-coding`),
and `.env` only holds the reference `jh://jikl-coding/RESEND_API_KEY`. The other variables (`NEXT_PUBLIC_*`, `RESEND_FROM`,
`RESEND_TO`, `GA_TRACKING_ID`) are public and stay in `.env`.

```bash
npm run dev:jh              # dev server with secrets from the vault (= jh run --env .env -- next dev)
npm run dev:jh -- --port 3001
jh env check .env           # do all references resolve?
jh env undo .env            # put the original values back into .env
```

Plain `npm run dev` works too, but the contact form then gets the text `jh://…` instead of the key and cannot send.
Production and preview keys are set in Vercel (Sensitive), not from this file.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
