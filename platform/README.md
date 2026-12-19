# Wasl Chat Platform (Next.js) — Radical Redesign

The world-class waslchat.app platform: Next.js App Router + TypeScript +
Tailwind, Arabic by default (RTL, no prefix) and English at `/en` (LTR),
security headers, and a radical dark glowing identity built with CSS/SVG
only (no new binaries).

Pages: `/` and `/en` (home), `/download` and `/en/download`,
`/privacy` and `/en/privacy`. The privacy pages are a faithful summary of
the live policy; the authoritative full text stays at
https://waslchat.app/privacy/ and is linked from both. No Supabase,
accounts, or secrets yet.

The app version and APK URL live in one place: `src/lib/site.ts`
(currently the plain `wasl_chat.apk`, version 2.4.1+103).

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

## Going live (owner-approved cutover)

Deploy `platform/` as the project root (for example on Vercel), verify the
preview end to end — home, download, privacy, `/web/`, and
`.well-known/assetlinks.json` must keep working — then point
waslchat.app DNS at it with rollback to GitHub Pages ready. Do not cut
over before that verification.
