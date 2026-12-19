"use client";

import { useEffect, useState } from "react";
import { APK_DOWNLOAD_URL, APP_VERSION, APK_SIZE, CONTACT_EMAIL, WEB_APP_URL } from "@/lib/site";

export type Locale = "ar" | "en";

export const chrome = {
  ar: {
    brand: "وصل شات",
    tagline: "تواصل بلا حدود",
    nav: [
      ["المميزات", "/#features"],
      ["العرض التفاعلي", "/#showcase"],
      ["الخصوصية", "/#privacy"],
      ["وصل AI", "/#ai"],
      ["المقارنة", "/#compare"],
      ["التحميل", "/download"],
      ["الأسئلة", "/#faq"],
    ],
    download: "حمّل لأندرويد",
    web: "نسخة الويب",
    langLabel: "English",
    langHref: "/en",
    homeHref: "/",
    privacyHref: "/privacy",
    downloadHref: "/download",
    menu: "القائمة",
    footerNote: `الإصدار ${APP_VERSION} · ${APK_SIZE} · أندرويد · مجاني · آيفون قريباً`,
    rights: "وصل شات — تطبيق مراسلة عربي أولاً بخصوصية تامة، بلا إعلانات وبلا بيع للبيانات.",
    privacy: "سياسة الخصوصية",
    contact: "تواصل معنا",
    colProduct: "المنتج",
    colTrust: "الثقة",
    colStart: "ابدأ الآن",
    made: "صُنع بفخر في المملكة العربية السعودية",
  },
  en: {
    brand: "Wasl Chat",
    tagline: "Connect without limits",
    nav: [
      ["Features", "/en#features"],
      ["Showcase", "/en#showcase"],
      ["Privacy", "/en#privacy"],
      ["Wasl AI", "/en#ai"],
      ["Compare", "/en#compare"],
      ["Download", "/en/download"],
      ["FAQ", "/en#faq"],
    ],
    download: "Download for Android",
    web: "Web version",
    langLabel: "العربية",
    langHref: "/",
    homeHref: "/en",
    privacyHref: "/en/privacy",
    downloadHref: "/en/download",
    menu: "Menu",
    footerNote: `Version ${APP_VERSION} · ${APK_SIZE} · Android · Free · iPhone soon`,
    rights: "Wasl Chat — Arabic-first messaging with total privacy, no ads and no data selling.",
    privacy: "Privacy policy",
    contact: "Contact us",
    colProduct: "Product",
    colTrust: "Trust",
    colStart: "Get started",
    made: "Proudly made in Saudi Arabia",
  },
} as const;

export function Logo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Wasl Chat" className="shrink-0 drop-shadow-[0_0_20px_rgba(45,212,191,.6)]">
      <defs>
        <linearGradient id="wasl-g" x1="0" y1="0" x2="64" y2="64">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="18" fill="url(#wasl-g)" />
      <path d="M18 22h28M18 32h19M18 42h24" stroke="#04211c" strokeWidth="5" strokeLinecap="round" />
      <circle cx="46" cy="42" r="4" fill="#04211c" />
    </svg>
  );
}

export function Header({ locale }: { locale: Locale }) {
  const t = chrome[locale];
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? Math.min(1, scrollY / max) : 0);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      {/* vertical reading-progress spine on the far edge */}
      <div aria-hidden="true" className="fixed end-0 top-0 z-[60] h-full w-[3px] bg-white/5">
        <div className="w-full bg-gradient-to-b from-lime-300 via-teal-300 to-violet-400" style={{ height: `${progress * 100}%` }} />
      </div>

      {/* floating side rail (desktop) / floating islands (mobile) — no top bar */}
      <header className="fixed start-3 top-3 z-50 lg:start-5 lg:top-5">
        <div className="glass-deep flex items-center gap-3 rounded-[1.6rem] p-2.5 pe-4 shadow-2xl shadow-black/60 lg:flex-col lg:rounded-[2rem] lg:px-2.5 lg:py-4">
          <a href={t.homeHref} aria-label={t.brand} className="block rotate-[-6deg] transition hover:rotate-0">
            <Logo size={46} />
          </a>
          <span className="leading-none lg:hidden">
            <span className="block text-base font-black">{t.brand}</span>
            <span className="mt-1 block text-[11px] font-bold text-lime-300">{t.tagline}</span>
          </span>
          <span aria-hidden="true" className="vertical-text hidden text-sm font-black tracking-[.35em] text-slate-300 lg:block">
            {t.brand} · WASL
          </span>
          <span aria-hidden="true" className="hidden h-16 w-px bg-gradient-to-b from-transparent via-teal-300/60 to-transparent lg:block" />
          <button
            type="button"
            aria-expanded={open}
            aria-label={t.menu}
            onClick={() => setOpen((v) => !v)}
            className="glass flex min-h-[48px] text-teal-200 min-w-[48px] items-center justify-center rounded-2xl text-xl font-black shadow-lg shadow-black/40 transition hover:rotate-6"
          >
            {open ? "✕" : "☰"}
          </button>
          <a href={t.langHref} hrefLang={locale === "ar" ? "en" : "ar"} className="hidden min-h-[48px] items-center justify-center rounded-2xl border border-white/15 px-2 text-xs font-black text-slate-200 transition hover:border-lime-300/70 hover:text-lime-200 lg:flex lg:[writing-mode:vertical-rl]">
            {t.langLabel}
          </a>
        </div>
        <a href={t.langHref} hrefLang={locale === "ar" ? "en" : "ar"} className="glass mt-2 flex min-h-[48px] w-fit items-center rounded-2xl px-4 text-sm font-black text-slate-100 lg:hidden">
          {t.langLabel}
        </a>
      </header>

      {/* full overlay menu with giant numbered links */}
      {open ? (
        <div className="tab-panel fixed inset-0 z-40 overflow-y-auto bg-[#02040a]/92 backdrop-blur-2xl">
          <Backdrop />
          <nav aria-label={t.menu} className="relative mx-auto max-w-4xl px-6 pb-40 pt-32 lg:ps-32">
            {t.nav.map(([label, href], i) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="group flex min-h-[64px] items-baseline gap-4 border-b border-white/10 py-2 transition hover:border-lime-300/60">
                <span className="text-outline text-3xl font-black" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-4xl font-black text-slate-100 transition group-hover:translate-x-2 group-hover:text-lime-200 sm:text-5xl">{label}</span>
                <span aria-hidden="true" className="ms-auto text-2xl text-teal-300 opacity-0 transition group-hover:opacity-100">↗</span>
              </a>
            ))}
            <a href={WEB_APP_URL} className="mt-8 inline-flex min-h-[56px] items-center gap-3 text-xl font-black text-teal-300 underline decoration-lime-300 decoration-4 underline-offset-8">
              {t.web} ↗
            </a>
          </nav>
        </div>
      ) : null}

      {/* smart sticky download dock — the download button lives here */}
      <div className="anim-dock fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl sm:bottom-5">
        <div className="glass-deep dock-shadow clip-ticket flex items-stretch overflow-hidden">
          <div className="flex min-w-0 flex-1 flex-col justify-center px-5 py-3">
            <span className="truncate text-sm font-black" dir="ltr">wasl_chat.apk</span>
            <span className="mt-0.5 text-xs font-bold text-slate-400" dir="ltr">{APP_VERSION} · {APK_SIZE} · Android</span>
          </div>
          <span aria-hidden="true" className="perforation my-3" />
          <a href={WEB_APP_URL} aria-label={t.web} className="flex min-w-[52px] items-center justify-center text-xl text-teal-300 transition hover:bg-white/10">🌐</a>
          <a href={APK_DOWNLOAD_URL} className="acid btn-beam flex min-h-[64px] items-center gap-2 px-5 text-base font-black text-[#0a1f05] transition hover:brightness-110 sm:px-7 sm:text-lg">
            ⬇ {t.download}
          </a>
        </div>
      </div>
    </>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = chrome[locale];
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black/60 pb-36">
      <div aria-hidden="true" className="aurora absolute inset-x-0 top-0 h-44 opacity-40 blur-2xl" />
      <div aria-hidden="true" className="text-outline-faint pointer-events-none absolute -top-8 end-0 select-none text-[26vw] font-black leading-none">
        {locale === "ar" ? "وصل" : "WASL"}
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pt-20 sm:px-8 lg:ps-32 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="-rotate-1">
          <div className="flex items-center gap-3"><span className="-rotate-6"><Logo size={54} /></span><span className="text-3xl font-black">{t.brand}</span></div>
          <p className="mt-5 max-w-md text-lg leading-9 text-slate-400">{t.rights}</p>
          <p className="mt-4 inline-block -rotate-1 border border-lime-300/40 px-3 py-1 text-sm font-bold text-lime-200">{t.footerNote}</p>
          <p className="mt-3 text-sm text-slate-500">{t.made}</p>
        </div>
        <nav aria-label={t.colProduct} className="flex flex-col items-start gap-1 md:translate-y-8">
          <h3 className="mb-2 text-sm font-black uppercase tracking-widest text-lime-300">{t.colProduct}</h3>
          {t.nav.slice(0, 5).map(([label, href], i) => (
            <a key={href} className="flex min-h-[48px] items-center gap-2 text-slate-300 transition hover:text-teal-200" href={href}>
              <span className="text-outline text-lg font-black" aria-hidden="true">{i + 1}</span>{label}
            </a>
          ))}
        </nav>
        <nav aria-label={t.colTrust} className="flex flex-col items-start gap-1">
          <h3 className="mb-2 text-sm font-black uppercase tracking-widest text-teal-300">{t.colTrust}</h3>
          <a className="flex min-h-[48px] items-center text-slate-300 transition hover:text-teal-200" href={t.privacyHref}>{t.privacy}</a>
          <a className="flex min-h-[48px] items-center text-slate-300 transition hover:text-teal-200" href={`mailto:${CONTACT_EMAIL}`}>{t.contact}: {CONTACT_EMAIL}</a>
          <a className="flex min-h-[48px] items-center text-slate-300 transition hover:text-teal-200" href={t.langHref}>{t.langLabel}</a>
        </nav>
        <nav aria-label={t.colStart} className="flex flex-col items-start gap-1 md:translate-y-8">
          <h3 className="mb-2 text-sm font-black uppercase tracking-widest text-violet-300">{t.colStart}</h3>
          <a className="flex min-h-[48px] items-center font-black text-lime-300 transition hover:text-lime-200" href={APK_DOWNLOAD_URL}>⬇ {t.download}</a>
          <a className="flex min-h-[48px] items-center text-slate-300 transition hover:text-teal-200" href={t.downloadHref}>{t.nav[5][0]}</a>
          <a className="flex min-h-[48px] items-center text-slate-300 transition hover:text-teal-200" href={WEB_APP_URL}>{t.web}</a>
        </nav>
      </div>
    </footer>
  );
}

export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="aurora absolute inset-0 opacity-70" />
      <div className="grid-bg absolute inset-0" />
      <div className="stars absolute inset-0" />
      <div className="anim-drift absolute -top-44 start-[6%] h-[36rem] w-[36rem] rounded-full bg-teal-400/20 blur-[125px]" />
      <div className="anim-drift absolute top-64 end-[-7rem] h-[32rem] w-[32rem] rounded-full bg-violet-500/20 blur-[135px]" style={{ animationDelay: "-6s" }} />
      <div className="absolute bottom-0 start-1/3 h-96 w-96 rounded-full bg-sky-500/10 blur-[115px]" />
    </div>
  );
}
