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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#03060d]/78 backdrop-blur-2xl">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-white/5">
        <div className="h-full bg-gradient-to-l from-teal-300 via-sky-400 to-violet-400 transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
      </div>
      <div className="mx-auto flex min-h-[74px] max-w-7xl items-center gap-3 px-4 sm:px-6">
        <a href={t.homeHref} className="flex min-h-[52px] items-center gap-3" aria-label={t.brand}>
          <Logo size={44} />
          <span className="leading-tight">
            <span className="block text-lg font-black tracking-tight">{t.brand}</span>
            <span className="block text-xs font-semibold text-teal-300/90">{t.tagline}</span>
          </span>
        </a>
        <nav aria-label={t.brand} className="mx-auto hidden items-center gap-0.5 xl:flex">
          {t.nav.map(([label, href]) => (
            <a key={href} href={href} className="flex min-h-[48px] items-center rounded-full px-3.5 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-2 xl:ms-0">
          <a href={t.langHref} hrefLang={locale === "ar" ? "en" : "ar"} className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-white/15 px-3 text-sm font-bold text-slate-200 transition hover:border-teal-300/60 hover:text-teal-200">
            {t.langLabel}
          </a>
          <a href={APK_DOWNLOAD_URL} className="anim-pulse-ring hidden min-h-[48px] items-center rounded-full bg-gradient-to-l from-teal-300 via-sky-400 to-violet-400 px-5 text-sm font-black text-[#04211c] transition hover:brightness-110 sm:flex">
            ⬇ {t.download}
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-label={t.menu}
            onClick={() => setOpen((v) => !v)}
            className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-white/15 text-xl text-slate-100 xl:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {open ? (
        <nav aria-label={t.menu} className="tab-panel border-t border-white/10 bg-[#03060d]/95 px-4 pb-5 pt-2 backdrop-blur-2xl xl:hidden">
          {t.nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="flex min-h-[52px] items-center rounded-2xl px-4 font-bold text-slate-200 transition hover:bg-white/10 hover:text-white">
              {label}
            </a>
          ))}
          <a href={APK_DOWNLOAD_URL} className="mt-3 flex min-h-[56px] items-center justify-center rounded-full bg-gradient-to-l from-teal-300 via-sky-400 to-violet-400 font-black text-[#04211c]">
            ⬇ {t.download}
          </a>
        </nav>
      ) : null}
    </header>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = chrome[locale];
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black/50">
      <div aria-hidden="true" className="aurora absolute inset-x-0 top-0 h-40 opacity-40 blur-2xl" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3"><Logo size={50} /><span className="text-2xl font-black">{t.brand}</span></div>
          <p className="mt-5 max-w-md leading-8 text-slate-400">{t.rights}</p>
          <p className="mt-4 text-sm font-bold text-teal-300">{t.footerNote}</p>
          <p className="mt-2 text-sm text-slate-500">{t.made}</p>
        </div>
        <nav aria-label={t.colProduct} className="flex flex-col items-start gap-1">
          <h3 className="mb-2 text-sm font-black uppercase tracking-widest text-slate-500">{t.colProduct}</h3>
          {t.nav.slice(0, 5).map(([label, href]) => (
            <a key={href} className="flex min-h-[48px] items-center text-slate-300 transition hover:text-teal-200" href={href}>{label}</a>
          ))}
        </nav>
        <nav aria-label={t.colTrust} className="flex flex-col items-start gap-1">
          <h3 className="mb-2 text-sm font-black uppercase tracking-widest text-slate-500">{t.colTrust}</h3>
          <a className="flex min-h-[48px] items-center text-slate-300 transition hover:text-teal-200" href={t.privacyHref}>{t.privacy}</a>
          <a className="flex min-h-[48px] items-center text-slate-300 transition hover:text-teal-200" href={`mailto:${CONTACT_EMAIL}`}>{t.contact}: {CONTACT_EMAIL}</a>
          <a className="flex min-h-[48px] items-center text-slate-300 transition hover:text-teal-200" href={t.langHref}>{t.langLabel}</a>
        </nav>
        <nav aria-label={t.colStart} className="flex flex-col items-start gap-1">
          <h3 className="mb-2 text-sm font-black uppercase tracking-widest text-slate-500">{t.colStart}</h3>
          <a className="flex min-h-[48px] items-center font-black text-teal-300 transition hover:text-teal-200" href={APK_DOWNLOAD_URL}>⬇ {t.download}</a>
          <a className="flex min-h-[48px] items-center text-slate-300 transition hover:text-teal-200" href={t.downloadHref}>{t.nav[5][0]}</a>
          <a className="flex min-h-[48px] items-center text-slate-300 transition hover:text-teal-200" href={WEB_APP_URL}>{t.web}</a>
        </nav>
      </div>
      <div aria-hidden="true" className="pointer-events-none relative select-none overflow-hidden pb-2 text-center text-[19vw] font-black leading-[.78] tracking-tight text-white/[.045]">
        {locale === "ar" ? "وصل" : "WASL"}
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
