"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { APK_DOWNLOAD_URL } from "@/lib/site";
export type Locale = "ar" | "en";
const t = {
  ar: { tagline: "تواصل بلا حدود", search: "ابحث في المميزات…", expert: "الخبير", home: "الرئيسية", apps: "المميزات", download: "تحميل", privacy: "الخصوصية", web: "نسخة الويب", footer: "وصل شات — من عائلة CTO-DRS", made: "صُنع بـ", skip: "تخطَّ إلى المميزات" },
  en: { tagline: "Connect without limits", search: "Search features…", expert: "Expert", home: "Home", apps: "Features", download: "Download", privacy: "Privacy", web: "Web app", footer: "Wasl Chat — from the CTO-DRS family", made: "Made with", skip: "Skip to features" },
};
export function ZapIcon({ className = "size-4" }: { className?: string }) {
  return (<svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg>);
}
export function SiteChrome({ locale, query, onQuery, children }: { locale: Locale; query?: string; onQuery?: (q: string) => void; children: ReactNode }) {
  const ar = locale === "ar"; const s = t[locale]; const base = ar ? "" : "/en";
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      e.preventDefault(); searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#library" className="skip-link">{s.skip}</a>
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-4">
          <a href={base || "/"} className="flex shrink-0 items-center gap-2.5" aria-label="Wasl Chat">
            <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-fuchsia-500 via-rose-500 to-teal-400 text-white shadow-lg shadow-fuchsia-500/30"><ZapIcon /></span>
            <span className="flex flex-col leading-none max-[379px]:hidden">
              <span className="text-lg font-extrabold tracking-tight">{ar ? <>وصل<span className="fx-brand-gradient"> شات</span></> : <>Wasl<span className="fx-brand-gradient"> Chat</span></>}</span>
              <span className="mt-0.5 hidden text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground sm:block">{s.tagline}</span>
            </span>
          </a>
          <div className="relative ms-auto w-full min-w-0 max-w-[220px] flex-1 sm:max-w-sm sm:flex-none">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
            <input ref={searchRef} type="search" value={query ?? ""} onChange={(e) => onQuery?.(e.target.value)} placeholder={s.search} aria-label={s.search}
              className="h-10 w-full rounded-full border border-border/70 bg-muted/50 ps-9 pe-9 text-sm outline-none placeholder:text-muted-foreground" />
            <kbd className="pointer-events-none absolute end-3 top-1/2 hidden -translate-y-1/2 items-center rounded border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:flex">/</kbd>
          </div>
          <a href="https://cto-drs.com" className="hidden h-9 items-center gap-1.5 rounded-full border px-3 text-sm font-medium hover:bg-accent md:inline-flex">{s.expert}</a>
          <div role="group" aria-label="Language" className="flex h-10 shrink-0 items-center rounded-full border border-border/70 bg-muted/50 p-1">
            <a href="/en" aria-current={!ar ? "page" : undefined} className={`flex h-8 items-center rounded-full px-2.5 text-xs font-semibold transition-colors sm:px-3 ${!ar ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`}>EN</a>
            <a href="/" aria-current={ar ? "page" : undefined} className={`flex h-8 items-center rounded-full px-2.5 text-xs font-semibold transition-colors sm:px-3 ${ar ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`}>عربي</a>
          </div>
          <a href={APK_DOWNLOAD_URL} className="hidden h-9 shrink-0 items-center rounded-full bg-gradient-to-r from-fuchsia-500 to-rose-500 px-4 text-sm font-semibold text-white shadow-md shadow-fuchsia-500/25 transition-all hover:from-fuchsia-400 hover:to-rose-400 sm:inline-flex">{s.download}</a>
        </div>
      </header>
      {children}
      <footer className="mt-auto border-t bg-muted/30">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-center text-[13px] text-muted-foreground sm:flex-row sm:text-start">
          <p>{s.footer}</p>
          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <a href={`${base}/download`} className="inline-flex min-h-10 items-center px-1 py-2 underline-offset-4 hover:underline">{s.download}</a>
            <a href={`${base}/privacy`} className="inline-flex min-h-10 items-center px-1 py-2 underline-offset-4 hover:underline">{s.privacy}</a>
            <a href="https://cto-drs.com" className="inline-flex min-h-10 items-center px-1 py-2 underline-offset-4 hover:underline">cto-drs.com</a>
            <a href="mailto:info@cto-drs.com" className="inline-flex min-h-10 items-center px-1 py-2 underline-offset-4 hover:underline">info@cto-drs.com</a>
            <a href="https://t.me/CTO_DRS" target="_blank" rel="noopener" className="inline-flex min-h-10 items-center px-1 py-2 underline-offset-4 hover:underline">Telegram</a>
            {s.made} <span className="text-rose-500" aria-hidden="true">♥</span>
          </p>
        </div>
      </footer>
      <GlassNav locale={locale} />
    </div>
  );
}
function GlassNav({ locale }: { locale: Locale }) {
  const ar = locale === "ar"; const s = t[locale]; const base = ar ? "" : "/en";
  const [active, setActive] = useState("home");
  const refs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [blob, setBlob] = useState({ x: 0, w: 0 });
  const items = [
    { id: "home", label: s.home, href: base || "/", icon: "M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" },
    { id: "apps", label: s.apps, href: `${base}/#library`, icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
    { id: "download", label: s.download, href: `${base}/download`, icon: "M12 3v12m0 0 4-4m-4 4-4-4M4 19h16" },
    { id: "privacy", label: s.privacy, href: `${base}/privacy`, icon: "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z" },
    { id: "expert", label: s.expert, href: "https://cto-drs.com", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9c1-4 4-6 7-6s6 2 7 6" },
  ];
  useEffect(() => { const el = refs.current[active]; if (el) setBlob({ x: el.offsetLeft, w: el.offsetWidth }); }, [active]);
  return (
    <nav aria-label="Quick navigation" className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 mx-auto max-w-sm md:hidden">
      <div dir="ltr" className="relative flex items-center justify-between rounded-full border border-white/10 bg-background/55 p-1.5 shadow-xl shadow-black/30 backdrop-blur-xl backdrop-saturate-150">
        <span aria-hidden className="absolute top-1.5 bottom-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/80 to-teal-400/70 shadow-lg shadow-fuchsia-500/20 transition-[transform,width] duration-500 ease-[cubic-bezier(.34,1.56,.64,1)]" style={{ width: blob.w, transform: `translateX(${blob.x}px)` }} />
        {items.map((it) => (
          <a key={it.id} ref={(el) => { refs.current[it.id] = el; }} href={it.href} onClick={() => setActive(it.id)}
            className={`relative z-10 flex min-h-12 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1.5 text-[11px] font-medium ${active === it.id ? "text-white" : "text-foreground/70"}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5" aria-hidden="true"><path d={it.icon} /></svg>
            <span className="max-w-full truncate">{it.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
