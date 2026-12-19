# Wasl Chat Platform (Next.js) — Phase 1

Phase 1 of the waslchat.app platform rebuild: Next.js App Router +
TypeScript + Tailwind, Arabic by default (RTL, no prefix) and English at
`/en` (LTR), security headers, and a home page carrying the live site's
content with the plain APK download. No Supabase, accounts, or secrets yet.
The live static site at the repository root is untouched by this phase;
this app is preview-only until the migration plan says otherwise.

The app version and APK URL live in one place: `src/lib/site.ts`.

## Run locally

```bash
cd platform
npm install
npm run dev
```

Open http://localhost:3000 (Arabic) and http://localhost:3000/en (English).

## Verify

```bash
npm run typecheck
npm run build
npm run start
```

## Preview deploy

Deploy the `platform/` directory as the project root (for example on
Vercel) to a preview domain only. Do not point waslchat.app at it in
this phase; DNS cutover is a later, owner-approved step with rollback to
GitHub Pages ready.
