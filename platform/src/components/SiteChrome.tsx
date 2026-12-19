"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { APK_DOWNLOAD_URL } from "@/lib/site";
export type Locale = "ar" | "en";
const t = {
  ar: { tagline: "تواصل بلا حدود", search: "ابحث في المميزات…", searchShort: "ابحث…", clearSearch: "مسح البحث", homeLabel: "وصل شات — الصفحة الرئيسية", expert: "الخبير", home: "الرئيسية", apps: "المميزات", download: "تحميل", privacy: "الخصوصية", security: "الأمان والثقة", developers: "المطورون والبوتات", vision: "رؤيتنا", account: "حسابي", web: "نسخة الويب", footer: "وصل شات — من عائلة CTO-DRS", made: "صُنع بـ", skip: "تخطَّ إلى المميزات", theme: "تبديل السمة", live: "متاح الآن" },
  en: { tagline: "Connect without limits", search: "Search features…", searchShort: "Search…", clearSearch: "Clear search", homeLabel: "Wasl Chat — home page", expert: "Expert", home: "Home", apps: "Features", download: "Download", privacy: "Privacy", security: "Security & Trust", developers: "Developers & Bots", vision: "Our Vision", account: "Account", web: "Web app", footer: "Wasl Chat — from the CTO-DRS family", made: "Made with", skip: "Skip to features", theme: "Toggle theme", live: "Available now" },
};
export function ZapIcon({ className = "size-4" }: { className?: string }) {
  return (<svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg>);
}
function ThemeToggle({ label }: { label: string }) {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.classList.contains("dark")); }, []);
  return (
    <button type="button" aria-label={label} aria-pressed={dark}
      onClick={() => { const next = !dark; setDark(next); document.documentElement.classList.toggle("dark", next); try { localStorage.setItem("wasl-theme", next ? "dark" : "light"); } catch {} }}
      className="grid size-12 shrink-0 place-items-center rounded-full border border-border/70 bg-muted/50 text-foreground/80 transition-all hover:rotate-12 hover:border-teal-500/50 hover:text-teal-500">
      {dark
        ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>}
    </button>
  );
}
export function SiteChrome({ locale, query, onQuery, children }: { locale: Locale; query?: string; onQuery?: (q: string) => void; children: ReactNode }) {
  const ar = locale === "ar"; const s = t[locale]; const base = ar ? "" : "/en";
  const searchRef = useRef<HTMLInputElement>(null);
  const [localQuery, setLocalQuery] = useState("");
  const searchValue = query ?? localQuery;
  const onSearch = (v: string) => { if (onQuery) onQuery(v); else setLocalQuery(v); };
  const submitSearch = () => {
    if (onQuery) return; // already filtering live on the home page
    const q = localQuery.trim();
    window.location.href = `${base}/?q=${encodeURIComponent(q)}#library`;
  };
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [path, setPath] = useState("");
  useEffect(() => {
    setPath(window.location.pathname);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      e.preventDefault(); searchRef.current?.focus();
    };
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    // Cards removed and re-added by the category/search filter are new DOM
    // nodes; without re-observing them they stay at opacity:0 forever.
    const observeReveals = () => document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    observeReveals();
    const mo = new MutationObserver(observeReveals);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("scroll", onScroll); io.disconnect(); mo.disconnect(); };
  }, []);
  const nav = [
    { label: s.home, href: base || "/", current: path === (base || "/") },
    { label: s.apps, href: `${base}/#library`, current: false },
    { label: s.download, href: `${base}/download`, current: path.endsWith("/download") },
    { label: s.privacy, href: `${base}/privacy`, current: path.endsWith("/privacy") },
    { label: s.account, href: `${base}/account`, current: path.endsWith("/account") || path.endsWith("/login") || path.endsWith("/register") },
  ];
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="skip-link">{s.skip}</a>
      {/* Exceptional floating top bar — Wasl teal glass capsule */}
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
        <div className={`wasl-ring relative mx-auto flex max-w-7xl items-center gap-2 rounded-[26px] border border-white/10 px-3 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 sm:gap-3 sm:px-4 ${scrolled ? "h-14 bg-background/75 shadow-[0_18px_50px_-18px_rgba(20,184,166,0.45)]" : "h-16 bg-background/55 shadow-[0_10px_36px_-16px_rgba(6,182,212,0.35)]"}`}>
          <span aria-hidden className="absolute inset-x-8 -bottom-px h-px bg-gradient-to-r from-transparent via-teal-400/70 to-transparent" />
          <a href={base || "/"} className="group flex min-h-12 shrink-0 items-center gap-2.5" aria-label={s.homeLabel} title={s.homeLabel}>
            <span className="relative grid size-10 place-items-center">
              <span aria-hidden className="wasl-logo-halo absolute inset-0 rounded-[13px] opacity-90 blur-[1px] transition-transform duration-500 group-hover:rotate-45" />
              <span className="wasl-grad relative grid size-9 place-items-center rounded-[11px] text-white shadow-lg shadow-teal-500/40 transition-transform duration-300 group-hover:scale-105"><ZapIcon /></span>
              <span aria-hidden className="wasl-live-dot absolute -end-0.5 -top-0.5 size-2.5 rounded-full border-2 border-background bg-teal-400" />
            </span>
            <span className="flex flex-col leading-none max-[420px]:hidden">
              <span className="text-lg font-extrabold tracking-tight">{ar ? <>وصل<span className="fx-brand-gradient"> شات</span></> : <>Wasl<span className="fx-brand-gradient"> Chat</span></>}</span>
              <span className="mt-0.5 hidden text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground sm:block">{s.tagline}</span>
            </span>
          </a>
          <nav aria-label={s.home} className="mx-1 hidden items-center lg:flex">
            {nav.map((n) => (
              <a key={n.href + n.label} href={n.href} aria-current={n.current ? "page" : undefined}
                className={`nav-link flex h-12 items-center rounded-full px-3.5 text-sm font-medium transition-colors ${n.current ? "text-teal-600 dark:text-teal-300" : "text-foreground/75 hover:text-foreground"}`}>{n.label}</a>
            ))}
          </nav>
          <div className="relative ms-auto w-full min-w-0 max-w-[170px] flex-1 transition-all duration-300 focus-within:max-w-[260px] sm:max-w-xs sm:focus-within:max-w-sm">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-teal-500" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
            <input ref={searchRef} type="search" value={searchValue} onChange={(e) => onSearch(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") submitSearch(); }}
              placeholder={s.searchShort} aria-label={s.search} title={s.search}
              className="h-12 w-full rounded-full border border-border/70 bg-muted/50 ps-9 pe-9 text-sm text-foreground caret-teal-500 outline-none transition-all placeholder:text-muted-foreground focus:border-teal-500/60 focus:bg-background focus:shadow-[0_0_0_4px_rgba(20,184,166,0.15)]" />
            {searchValue && (
              <button type="button" aria-label={s.clearSearch} title={s.clearSearch}
                onClick={() => { onSearch(""); searchRef.current?.focus(); }}
                className="absolute end-1 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-teal-500/10 hover:text-teal-600 dark:hover:text-teal-300">
                <span aria-hidden="true" className="text-base leading-none">✕</span>
              </button>
            )}
            {!searchValue && <kbd className="pointer-events-none absolute end-3 top-1/2 hidden -translate-y-1/2 items-center rounded border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:flex">/</kbd>}
          </div>
          <a href="https://cto-drs.com" className="hidden h-11 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-300 md:inline-flex">{s.expert}</a>
          <ThemeToggle label={s.theme} />
          <div role="group" aria-label="Language" className="flex shrink-0 items-center rounded-full border border-border/70 bg-muted/50 p-0.5">
            <a href={ar ? `/en${path === "/" ? "" : path}` : (path || "/en")} aria-current={!ar ? "page" : undefined} className={`flex h-12 min-h-12 items-center rounded-full px-3 text-xs font-semibold transition-all ${!ar ? "wasl-grad text-white shadow-md shadow-teal-500/30" : "text-muted-foreground hover:text-foreground"}`}>EN</a>
            <a href={!ar ? (path.replace(/^\/en/, "") || "/") : (path || "/")} aria-current={ar ? "page" : undefined} className={`flex h-12 min-h-12 items-center rounded-full px-3 text-xs font-semibold transition-all ${ar ? "wasl-grad text-white shadow-md shadow-teal-500/30" : "text-muted-foreground hover:text-foreground"}`}>عربي</a>
          </div>
          <a href={APK_DOWNLOAD_URL} className="wasl-grad wasl-shine hidden h-11 shrink-0 items-center gap-1.5 rounded-full px-5 text-sm font-bold text-white shadow-lg shadow-teal-500/35 transition-transform hover:scale-[1.03] active:scale-95 sm:inline-flex">↓ {s.download}</a>
          <span aria-hidden className="absolute inset-x-6 bottom-0 h-[2px] origin-start rounded-full bg-gradient-to-r from-teal-400 via-cyan-500 to-sky-500 transition-transform duration-150" style={{ transform: `scaleX(${progress})` }} />
        </div>
      </header>
      {children}
      <footer className="relative mt-auto overflow-hidden border-t bg-muted/30 pb-24 md:pb-0">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/60 to-transparent" />
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3">
          <div>
            <p className="flex items-center gap-2.5">
              <span className="wasl-grad grid size-9 place-items-center rounded-[11px] text-white shadow-md shadow-teal-500/30"><ZapIcon /></span>
              <span className="text-lg font-extrabold">{ar ? <>وصل<span className="fx-brand-gradient"> شات</span></> : <>Wasl<span className="fx-brand-gradient"> Chat</span></>}</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">{s.footer}. {s.tagline}.</p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-700 dark:text-teal-300"><span aria-hidden className="wasl-live-dot size-2 rounded-full bg-teal-400" />{s.live}</p>
          </div>
          <nav aria-label={s.apps} className="flex flex-col gap-1 text-sm">
            {nav.map((n) => (<a key={n.href + n.label} href={n.href} className="inline-flex min-h-12 items-center px-1 text-muted-foreground underline-offset-4 transition-colors hover:text-teal-600 hover:underline dark:hover:text-teal-300">{n.label}</a>))}
          </nav>
          <div className="flex flex-col gap-1 text-sm">
            <a href={`${base}/vision`} className="inline-flex min-h-12 items-center px-1 text-muted-foreground underline-offset-4 transition-colors hover:text-teal-600 hover:underline dark:hover:text-teal-300">{s.vision}</a>
            <a href={`${base}/developers`} className="inline-flex min-h-12 items-center px-1 text-muted-foreground underline-offset-4 transition-colors hover:text-teal-600 hover:underline dark:hover:text-teal-300">{s.developers}</a>
            <a href={`${base}/security`} className="inline-flex min-h-12 items-center px-1 text-muted-foreground underline-offset-4 transition-colors hover:text-teal-600 hover:underline dark:hover:text-teal-300">{s.security}</a>
            <a href="https://cto-drs.com" className="inline-flex min-h-12 items-center px-1 text-muted-foreground underline-offset-4 transition-colors hover:text-teal-600 hover:underline dark:hover:text-teal-300">cto-drs.com</a>
            <a href="mailto:info@cto-drs.com" className="inline-flex min-h-12 items-center px-1 text-muted-foreground underline-offset-4 transition-colors hover:text-teal-600 hover:underline dark:hover:text-teal-300">info@cto-drs.com</a>
            <a href="https://t.me/CTO_DRS" target="_blank" rel="noopener" className="inline-flex min-h-12 items-center px-1 text-muted-foreground underline-offset-4 transition-colors hover:text-teal-600 hover:underline dark:hover:text-teal-300">Telegram</a>
          </div>
        </div>
        <div className="border-t">
          <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-[13px] text-muted-foreground">
            <span>{s.footer}</span>
            <span>{s.made} <span className="text-teal-500" aria-hidden="true">♥</span></span>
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
    { id: "account", label: s.account, href: `${base}/account`, icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9c1-4 4-6 7-6s6 2 7 6" },
  ];
  useEffect(() => {
    const p = window.location.pathname;
    if (p.endsWith("/download")) setActive("download");
    else if (p.endsWith("/privacy")) setActive("privacy");
    else if (p.endsWith("/account") || p.endsWith("/login") || p.endsWith("/register")) setActive("account");
    const place = () => { const el = refs.current[active]; if (el) setBlob({ x: el.offsetLeft, w: el.offsetWidth }); };
    place(); window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);
  return (
    <nav aria-label="Quick navigation" className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 mx-auto max-w-md md:hidden">
      <div dir="ltr" className="wasl-ring relative flex items-end justify-between rounded-[30px] border border-white/10 bg-background/60 p-1.5 shadow-[0_24px_60px_-18px_rgba(20,184,166,0.55)] backdrop-blur-xl backdrop-saturate-150">
        <span aria-hidden className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/80 to-transparent" />
        <span aria-hidden className="wasl-grad absolute top-1.5 bottom-1.5 rounded-[24px] opacity-90 shadow-lg shadow-teal-500/35 transition-[transform,width] duration-500 ease-[cubic-bezier(.34,1.56,.64,1)]" style={{ width: blob.w, transform: `translateX(${blob.x}px)` }} />
        {items.map((it) => {
          const isActive = active === it.id;
          const center = it.id === "download";
          return (
            <a key={it.id} ref={(el) => { refs.current[it.id] = el; }} href={it.href} onClick={() => setActive(it.id)} aria-current={isActive ? "page" : undefined}
              className={`relative z-10 flex min-h-12 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-[24px] px-1 py-1.5 text-[11px] font-semibold transition-all duration-300 ${isActive ? "text-white" : "text-foreground/70"}`}>
              <span className={`grid place-items-center rounded-full transition-all duration-300 ${center ? "wasl-grad wasl-shine -mt-7 size-14 text-white shadow-xl shadow-teal-500/45 ring-4 ring-background/70" : isActive ? "size-8 -translate-y-0.5 scale-110" : "size-8"}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={center ? "size-6" : "size-5"} aria-hidden="true"><path d={it.icon} /></svg>
              </span>
              <span className="max-w-full truncate">{it.label}</span>
              <span aria-hidden className={`size-1 rounded-full bg-teal-300 transition-opacity ${isActive && !center ? "opacity-100" : "opacity-0"}`} />
            </a>
          );
        })}
      </div>
    </nav>
  );
}
