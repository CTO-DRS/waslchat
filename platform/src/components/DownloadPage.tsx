import { APK_DOWNLOAD_URL, APK_SIZE, APP_VERSION, CONTACT_EMAIL, WEB_APP_URL } from "@/lib/site";
import { Backdrop, Footer, Header, Logo, type Locale } from "./SiteChrome";
import { Glow, Reveal } from "./Interactive";

const c = {
  ar: {
    eyebrow: "تحميل وصل شات",
    title: "حمّل وصل شات لأندرويد",
    sub: "ملف APK عادي يثبّت مباشرة، مجاني وبدون إعلانات. التوزيع من موقعنا قبل النشر على Google Play.",
    download: "حمّل wasl_chat.apk",
    web: "أو استخدم نسخة الويب ←",
    fileRows: [
      ["الملف", "wasl_chat.apk"],
      ["الإصدار", APP_VERSION],
      ["الحجم", APK_SIZE],
      ["النظام", "أندرويد · آيفون قريباً"],
      ["السعر", "مجاني · بلا إعلانات"],
    ],
    stepsTitle: "التثبيت في أربع خطوات",
    steps: [
      ["حمّل الملف", `اضغط زر التحميل واحفظ wasl_chat.apk (${APK_SIZE}) على هاتفك.`],
      ["افتح الملف واسمح بالتثبيت", "قد يطلب أندرويد السماح بالتثبيت من هذا المصدر؛ اسمح به ثم أكمل."],
      ["سجّل حسابك", "ببريدك الإلكتروني أو بحساب Google."],
      ["احفظ كلمة سر النسخة الاحتياطية", "هي مفتاح استرجاع رسائلك المشفّرة على جهاز جديد، ولا يمكن استرجاعها إن نسيتها."],
    ],
    notesTitle: "قبل أن تبدأ",
    notes: [
      "المحادثات الخاصة والمجموعات الخاصة مشفّرة من طرف لطرف تلقائياً.",
      "القنوات والمجتمعات ومحادثات البوتات ليست مشفّرة من طرف لطرف.",
      "آيفون قادم؛ النسخة الحالية لأندرويد فقط.",
      `لأي مشكلة في التحميل أو التثبيت راسلنا على ${CONTACT_EMAIL}.`,
    ],
    privacy: "سياسة الخصوصية",
    privacyHref: "/privacy",
  },
  en: {
    eyebrow: "Download Wasl Chat",
    title: "Download Wasl Chat for Android",
    sub: "A plain APK that installs directly, free with no ads. Distributed from our site before Google Play.",
    download: "Download wasl_chat.apk",
    web: "Or use the web version →",
    fileRows: [
      ["File", "wasl_chat.apk"],
      ["Version", APP_VERSION],
      ["Size", APK_SIZE],
      ["Platform", "Android · iPhone soon"],
      ["Price", "Free · No ads"],
    ],
    stepsTitle: "Install in four steps",
    steps: [
      ["Download the file", `Tap the button and save wasl_chat.apk (${APK_SIZE}) on your phone.`],
      ["Open it and allow install", "Android may ask to allow installs from this source; allow it and continue."],
      ["Create your account", "With your email or Google account."],
      ["Save your backup password", "It is the key to your encrypted messages on a new device and cannot be recovered."],
    ],
    notesTitle: "Before you start",
    notes: [
      "Private chats and private groups are end-to-end encrypted automatically.",
      "Channels, communities and bot chats are not end-to-end encrypted.",
      "iPhone is coming; the current release is Android only.",
      `For download or install problems, email ${CONTACT_EMAIL}.`,
    ],
    privacy: "Privacy policy",
    privacyHref: "/en/privacy",
  },
} as const;

export default function DownloadPage({ locale }: { locale: Locale }) {
  const t = c[locale];
  return (
    <div className="relative min-h-screen">
      <Header locale={locale} />
      <main>
        <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
          <Backdrop />
          <div aria-hidden="true" className="ring-conic anim-spin-slow absolute left-1/2 top-40 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full opacity-40" />
          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
            <div className="anim-rise flex justify-center"><Logo size={104} /></div>
            <p className="anim-rise anim-rise-1 mt-9 text-sm font-black uppercase tracking-[.25em] text-teal-300">⬇ {t.eyebrow}</p>
            <h1 className="anim-rise anim-rise-1 mt-4 text-5xl font-black leading-tight sm:text-7xl">{t.title}</h1>
            <p className="anim-rise anim-rise-2 mx-auto mt-6 max-w-2xl text-lg leading-9 text-slate-300">{t.sub}</p>
            <div className="anim-rise anim-rise-3 mt-11 flex flex-wrap items-center justify-center gap-4">
              <a href={APK_DOWNLOAD_URL} className="btn-beam anim-pulse-ring flex min-h-[68px] items-center rounded-full bg-gradient-to-l from-teal-300 via-sky-400 to-violet-400 px-11 text-xl font-black text-[#04211c] transition hover:scale-[1.04] hover:brightness-110">
                ⬇ {t.download}
              </a>
              <a href={WEB_APP_URL} className="glass flex min-h-[68px] items-center rounded-full px-9 text-lg font-bold transition hover:border-teal-300/60">{t.web}</a>
            </div>
            <Reveal delay={150} className="mx-auto mt-14 max-w-xl text-start">
              <Glow className="glass-deep card-hover overflow-hidden rounded-[2rem]">
                <dl>
                  {t.fileRows.map(([k, v], i) => (
                    <div key={k} className={`flex min-h-[58px] items-center justify-between gap-4 px-7 py-3 ${i ? "border-t border-white/[.07]" : ""}`}>
                      <dt className="font-bold text-slate-400">{k}</dt>
                      <dd className={`font-black ${i === 2 ? "text-gradient text-xl" : "text-slate-100"}`} dir={i < 3 ? "ltr" : undefined}>{v}</dd>
                    </div>
                  ))}
                </dl>
              </Glow>
            </Reveal>
          </div>
        </section>
        <section className="relative py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal><h2 className="text-4xl font-black sm:text-5xl">{t.stepsTitle}</h2></Reveal>
            <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.steps.map(([title, body], i) => (
                <Reveal as="li" key={title} delay={i * 110}>
                  <Glow className="glass card-hover relative h-full rounded-[1.9rem] p-7 pt-12">
                    <span className="text-gradient absolute -top-6 start-6 text-7xl font-black" aria-hidden="true">{i + 1}</span>
                    <h3 className="mt-4 text-xl font-black">{title}</h3>
                    <p className="mt-2 leading-7 text-slate-400">{body}</p>
                  </Glow>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={120}>
              <div className="glass-deep mt-12 rounded-[2.2rem] p-8 sm:p-11">
                <h2 className="text-2xl font-black">🛡️ {t.notesTitle}</h2>
                <ul className="mt-6 grid gap-4 leading-8 text-slate-300 sm:grid-cols-2">
                  {t.notes.map((n) => (
                    <li key={n} className="flex gap-3">
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-400/20 text-sm font-black text-teal-300" aria-hidden="true">✓</span>{n}
                    </li>
                  ))}
                </ul>
                <a href={t.privacyHref} className="mt-7 inline-flex min-h-[52px] items-center font-black text-teal-300 transition hover:text-teal-200">{t.privacy} ←</a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
