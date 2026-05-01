# Zawiya

Combined portfolio and résumé site for Zawiya, a cybersecurity expert. Built as a senior, technical, editorial site — Next.js 15 App Router, Tailwind CSS v4, MDX via velite, deployed on Vercel.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript strict
- Tailwind CSS v4 (inline `@theme` config — no `tailwind.config.js`)
- MDX content via velite, validated by Zod at build time
- shadcn/ui primitives (Button, Input, Textarea, Card, Sheet)
- Server Actions + Resend for the contact form, rate-limited via Vercel KV
- Vitest + Testing Library (unit), Playwright + axe (E2E and a11y)

## Commands

```bash
npm install         # install dependencies
npm run dev         # start dev server (runs velite first)
npm run build       # production build (velite then next build)
npm run start       # serve the production build
npm run lint        # next lint
npm run typecheck   # tsc --noEmit
npm run format      # prettier write
npm run test        # vitest unit tests
npm run test:e2e    # playwright e2e + axe
```

## Environment

Copy `.env.example` to `.env.local` and fill in:

- `RESEND_API_KEY` — Resend SDK key for the contact form
- `CONTACT_TO_EMAIL` — destination address for contact submissions
- `KV_REST_API_URL`, `KV_REST_API_TOKEN` — Vercel KV credentials (rate limiting)
- `NEXT_PUBLIC_SITE_URL` — absolute base URL (defaults to `http://localhost:3000`)

## Deploy

Vercel Hobby tier. Production deploys on push to `main`; preview deploys per PR. Domain TBD.

## Structure

See `docs/superpowers/specs/2026-05-01-zawiya-portfolio-design.md` for the design spec, and `app/`, `content/`, `components/` for implementation.
