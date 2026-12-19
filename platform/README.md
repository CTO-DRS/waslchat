# Wasl Chat Platform (Next.js) — Design v3 — avant-garde, elegant

The elegant avant-garde waslchat.app platform: floating side rail, asymmetric magazine hero with giant outline typography, ticket download + sticky dock, horizontal feature rail, visual comparison cards: Next.js App Router + TypeScript +
Tailwind, Arabic by default (RTL, no prefix) and English at `/en` (LTR),
security headers, and a unique dark glowing identity built with CSS/SVG
only (no new binaries, no new libraries): animated live-chat phone hero,
aurora/starfield backdrops, scroll-reveal sections, bento features,
interactive showcase tabs, honest privacy stats and comparison, Wasl AI
demo chips, and a giant CTA.

Pages: `/` and `/en` (home), `/download` and `/en/download`,
`/privacy` and `/en/privacy`. The privacy pages are a faithful summary of
the live policy; the authoritative full text stays at
https://waslchat.app/privacy/ and is linked from both. No Supabase,
accounts, or secrets yet.

The app version and APK URL live in one place: `src/lib/site.ts`
(currently the plain `wasl_chat.apk`, version 2.4.1+103, 87.3 MB).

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
