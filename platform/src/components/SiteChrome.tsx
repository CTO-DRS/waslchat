import { APK_DOWNLOAD_URL, APP_VERSION, CONTACT_EMAIL, WEB_APP_URL } from "@/lib/site";

export type Locale = "ar" | "en";

export const chrome = {
  ar: {
    brand: "وصل شات",
    tagline: "تواصل بلا حدود",
    nav: [
      ["المميزات", "/#features"],
      ["الخصوصية", "/#privacy"],
      ["وصل AI", "/#ai"],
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
    footerNote: `الإصدار ${APP_VERSION} · أندرويد · مجاني · آيفون قريباً`,
    rights: "وصل شات — تطبيق مراسلة عربي بخصوصية تامة.",
    privacy: "سياسة الخصوصية",
    contact: "تواصل معنا",
  },
  en: {
    brand: "Wasl Chat",
    tagline: "Connect without limits",
    nav: [
      ["Features", "/en#features"],
      ["Privacy", "/en#privacy"],
      ["Wasl AI", "/en#ai"],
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
    footerNote: `Version ${APP_VERSION} · Android · Free · iPhone soon`,
    rights: "Wasl Chat — Arabic-first messaging with total privacy.",
    privacy: "Privacy policy",
    contact: "Contact us",
  },
} as const;

export function Logo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Wasl Chat" className="shrink-0 drop-shadow-[0_0_18px_rgba(45,212,191,.55)]">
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
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#04070d]/75 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center gap-3 px-4 sm:px-6">
        <a href={t.homeHref} className="flex min-h-[48px] items-center gap-3" aria-label={t.brand}>
          <Logo size={42} />
          <span className="leading-tight">
            <span className="block text-lg font-black tracking-tight">{t.brand}</span>
            <span className="block text-xs text-teal-300/90">{t.tagline}</span>
          </span>
        </a>
        <nav aria-label={t.brand} className="mx-auto hidden items-center gap-1 lg:flex">
          {t.nav.map(([label, href]) => (
            <a key={href} href={href} className="flex min-h-[48px] items-center rounded-full px-4 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <a href={t.langHref} hrefLang={locale === "ar" ? "en" : "ar"} className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-white/15 px-3 text-sm font-bold text-slate-200 transition hover:border-teal-300/60 hover:text-teal-200">
            {t.langLabel}
          </a>
          <a href={APK_DOWNLOAD_URL} className="anim-pulse-ring hidden min-h-[48px] items-center rounded-full bg-gradient-to-l from-teal-300 via-sky-400 to-violet-400 px-5 text-sm font-black text-[#04211c] transition hover:brightness-110 sm:flex">
            {t.download}
          </a>
        </div>
      </div>
    </header>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = chrome[locale];
  return (
    <footer className="relative border-t border-white/10 bg-black/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3"><Logo size={46} /><span className="text-xl font-black">{t.brand}</span></div>
          <p className="mt-4 max-w-md leading-8 text-slate-400">{t.rights}</p>
          <p className="mt-3 text-sm font-semibold text-teal-300">{t.footerNote}</p>
        </div>
        <nav aria-label={t.download} className="flex flex-col items-start gap-1">
          <a className="flex min-h-[48px] items-center font-bold text-teal-300 hover:text-teal-200" href={APK_DOWNLOAD_URL}>{t.download}</a>
          <a className="flex min-h-[48px] items-center text-slate-300 hover:text-white" href={t.downloadHref}>{t.nav[3][0]}</a>
          <a className="flex min-h-[48px] items-center text-slate-300 hover:text-white" href={WEB_APP_URL}>{t.web}</a>
        </nav>
        <nav aria-label={t.privacy} className="flex flex-col items-start gap-1">
          <a className="flex min-h-[48px] items-center text-slate-300 hover:text-white" href={t.privacyHref}>{t.privacy}</a>
          <a className="flex min-h-[48px] items-center text-slate-300 hover:text-white" href={`mailto:${CONTACT_EMAIL}`}>{t.contact}: {CONTACT_EMAIL}</a>
          <a className="flex min-h-[48px] items-center text-slate-300 hover:text-white" href={t.langHref}>{t.langLabel}</a>
        </nav>
      </div>
    </footer>
  );
}

export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div className="anim-drift absolute -top-40 start-[8%] h-[34rem] w-[34rem] rounded-full bg-teal-400/20 blur-[120px]" />
      <div className="anim-drift absolute top-64 end-[-6rem] h-[30rem] w-[30rem] rounded-full bg-violet-500/20 blur-[130px]" style={{ animationDelay: "-6s" }} />
      <div className="absolute bottom-0 start-1/3 h-96 w-96 rounded-full bg-sky-500/10 blur-[110px]" />
    </div>
  );
}
