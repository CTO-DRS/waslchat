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

## Accounts (Supabase Auth)

`/login`, `/register`, `/account` (+ `/en/...`) use the same Supabase
project as the app — no separate accounts. The client is fetch-only
(`src/lib/supabase.ts`, no extra dependency); only the public anon key
is used, RLS stays the guard, and no encrypted content is touched.

Setup on Vercel (project `waslchat-platform` → Settings → Environment
Variables), then redeploy:

- `NEXT_PUBLIC_SUPABASE_URL` — the app project's URL
  (`https://<project-ref>.supabase.co`)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — the project's anon/publishable key
  (never the service-role key)

In Supabase Dashboard → Authentication → URL Configuration, add redirect
URLs: `https://waslchat.app/account`, `https://waslchat.app/en/account`,
`https://waslchat.app/login`, `https://waslchat.app/en/login` (and the
`*.vercel.app` equivalents for previews). Enable the Google provider
there if Google sign-in is wanted. Without the env vars the pages show
an elegant "being set up" state instead of breaking.

Accounts env vars are configured in Vercel (2026-12-19); this note triggers a fresh production deploy so the login pages pick them up.
