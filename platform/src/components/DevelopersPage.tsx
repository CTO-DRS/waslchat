"use client";
import { SiteChrome, type Locale } from "./SiteChrome";
import { CONTACT_EMAIL } from "@/lib/site";

// Honest developers page: no public API, webhooks, SDK, or bot tokens exist
// yet, and none are promised as ready. Server-side bot auto-replies are
// designed owner-controlled opt-in and off by default (owner decision
// 2026-12-12) and are not live; they are listed as roadmap, never as fact.
const COPY = {
  ar: {
    badge: "للمطورين وصانعي البوتات",
    titleA: "المطورون و",
    titleB: "البوتات",
    intro: "ما المتاح اليوم فعلاً، وما هو خارطة طريق لم يُبنَ بعد. بلا وعود API جاهز وبلا مفاتيح وهمية.",
    stats: [["كتالوج البوتات", "متاح"], ["API عام", "خارطة طريق"], ["ردود بوت السيرفر", "قيد الإعداد"]],
    botsTitle: "ما البوتات في وصل؟",
    bots: [
      ["كتالوج بوتات جاهز للتصفح", "تصفح البوتات المتاحة اليوم من كتالوج البوتات وجرّبها داخل التطبيق."],
      ["أزرار تفاعلية في القنوات", "رسائل القنوات تدعم أزراراً تفاعلية يضغطها المتابعون وتُحتسب نقراتها."],
      ["بوت تحت تحكم مالكه", "أي رد آلي من السيرفر مصمم ليكون إعداداً اختيارياً بيد المالك ومطفياً افتراضياً، فلا يتغير سلوك أي بوت عند المستخدمين إلا إذا فعّله مالكه."],
    ],
    todayTitle: "كيف تبدأ اليوم؟",
    today: [
      ["١. استكشف الكتالوج", "افتح كتالوج البوتات وشاهد ما هو متاح وجرّبه بنفسك في التطبيق أو نسخة الويب."],
      ["٢. ادرس المصدر العام", "مستودع المنصة والموقع عام على GitHub؛ اقرأ بنيته وطريقة عمله قبل أن تقترح."],
      ["٣. اقترح بوتك", "راسل المطوّر بفكرة بوتك وما يحتاجه؛ الإضافة اليوم تتم بالتنسيق المباشر، لا بمفتاح API ذاتي."],
    ],
    rulesTitle: "قواعد بوت آمنة",
    rules: [
      ["اختياري ومطفي افتراضياً", "لا ردود آلية تعمل من تلقاء نفسها؛ التفعيل قرار مالك البوت وحده."],
      ["لا قراءة للمحادثات المشفرة", "المحادثات الخاصة مشفرة من طرف لطرف؛ لا بوت يقرأ محتواها."],
      ["موافقة صريحة قبل أي إرسال خارجي", "لا يُرسل نص مستخدم إلى خدمة خارجية أو ذكاء اصطناعي إلا بموافقته الصريحة."],
      ["بلا إزعاج", "لا رسائل جماعية غير مرغوبة ولا التفاف على حظر المستخدم أو إيقافه للبوت."],
    ],
    roadmapTitle: "خارطة الطريق — غير متاح بعد",
    roadmapIntro: "هذه بنود لم تُبنَ بعد، ونذكرها صراحة بدل بيعها كجاهزة:",
    roadmap: [
      "API عام موثّق للمطورين مع مفاتيح وصول.",
      "Webhooks لأحداث الرسائل والقنوات.",
      "ردود بوت من السيرفر بعد اكتمال بوابة المالك والاختبارات (مصممة اختيارية ومطفية افتراضياً).",
      "SDK وأمثلة كود وبيئة تجريبية Sandbox.",
      "نشر بوت ذاتي في الكتالوج دون تنسيق يدوي.",
    ],
    catalog: "كتالوج البوتات",
    github: "GitHub — CTO-DRS",
    site: "cto-drs.com",
    telegram: "Telegram المطوّر",
    contact: "عندك فكرة بوت أو سؤال مطوّر؟ راسلنا:",
  },
  en: {
    badge: "For developers and bot builders",
    titleA: "Developers & ",
    titleB: "Bots",
    intro: "What is actually available today, and what is roadmap not built yet. No ready-API promises, no imaginary keys.",
    stats: [["Bot catalog", "Available"], ["Public API", "Roadmap"], ["Server bot replies", "In preparation"]],
    botsTitle: "What are bots in Wasl?",
    bots: [
      ["A browsable bot catalog", "Browse today's available bots in the bot catalog and try them inside the app."],
      ["Interactive channel buttons", "Channel messages support interactive buttons followers tap, with clicks counted."],
      ["Bots under their owner's control", "Any server-side auto-reply is designed as an owner-controlled opt-in, off by default, so no bot's behaviour changes for users unless its owner enables it."],
    ],
    todayTitle: "How to start today",
    today: [
      ["1. Explore the catalog", "Open the bot catalog, see what exists, and try it yourself in the app or web version."],
      ["2. Study the public source", "The platform and site repository is public on GitHub; read its structure before proposing."],
      ["3. Propose your bot", "Message the developer with your bot idea and its needs; adding one today is by direct coordination, not a self-serve API key."],
    ],
    rulesTitle: "Safe bot rules",
    rules: [
      ["Opt-in and off by default", "No automatic replies run on their own; enabling is the bot owner's decision alone."],
      ["No reading encrypted chats", "Private chats are end-to-end encrypted; no bot reads their content."],
      ["Explicit consent before any external send", "User text is never sent to an external or AI service without explicit consent."],
      ["No spam", "No unwanted bulk messages and no circumventing a user's block or stop."],
    ],
    roadmapTitle: "Roadmap — not available yet",
    roadmapIntro: "These are not built yet, and we say so plainly instead of selling them as ready:",
    roadmap: [
      "A documented public developer API with access keys.",
      "Webhooks for message and channel events.",
      "Server-side bot replies after the owner gate and tests complete (designed opt-in, off by default).",
      "An SDK, code examples, and a sandbox environment.",
      "Self-serve bot publishing to the catalog without manual coordination.",
    ],
    catalog: "Bot catalog",
    github: "GitHub — CTO-DRS",
    site: "cto-drs.com",
    telegram: "Developer on Telegram",
    contact: "Have a bot idea or a developer question? Email us:",
  },
};

function Cards({ items }: { items: string[][] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map(([title, body]) => (
        <div key={title} className="rounded-2xl border border-border/70 bg-muted/30 p-4">
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
        </div>
      ))}
    </div>
  );
}

export default function DevelopersPage({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <SiteChrome locale={locale}>
      <main id="main" className="flex-1 pb-24 md:pb-0">
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0"><div className="fx-blob fx-blob--a" /><div className="fx-blob fx-blob--b" /></div>
          <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 text-center sm:pb-16 sm:pt-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3.5 py-1.5 text-xs font-medium text-teal-700 dark:text-teal-300">✦ {c.badge}</span>
            <h1 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              {c.titleA}<span className="fx-brand-gradient whitespace-nowrap">{c.titleB}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">{c.intro}</p>
            <dl className="mx-auto mt-8 flex max-w-lg flex-wrap items-stretch justify-center gap-3">
              {c.stats.map(([label, value]) => (
                <div key={label} className="min-w-32 flex-1 rounded-2xl border border-teal-500/25 bg-teal-500/5 px-4 py-3">
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 text-lg font-extrabold text-teal-600 dark:text-teal-300">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section data-reveal className="mx-auto max-w-3xl px-4 pb-20">
          <h2 className="mb-3 text-xl font-extrabold">{c.botsTitle}</h2>
          <Cards items={c.bots} />
          <h2 className="mb-3 mt-10 text-xl font-extrabold">{c.todayTitle}</h2>
          <Cards items={c.today} />
          <h2 className="mb-3 mt-10 text-xl font-extrabold">{c.rulesTitle}</h2>
          <Cards items={c.rules} />
          <div className="mt-10 rounded-[24px] border border-amber-500/30 bg-amber-500/5 p-5">
            <h2 className="text-xl font-extrabold">{c.roadmapTitle}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{c.roadmapIntro}</p>
            <ul className="mt-3 list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-muted-foreground">
              {c.roadmap.map((item) => (<li key={item}>{item}</li>))}
            </ul>
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            {c.contact}{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-12 items-center font-semibold text-teal-600 underline-offset-4 hover:underline dark:text-teal-300">{CONTACT_EMAIL}</a>
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <a href="/bots" className="inline-flex h-12 items-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 px-6 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition-all hover:from-teal-400 hover:to-cyan-400">{c.catalog}</a>
            <a href="https://github.com/CTO-DRS" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full border border-teal-500/40 px-6 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-500/10 dark:text-teal-300">{c.github}</a>
            <a href="https://cto-drs.com" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full border border-teal-500/40 px-6 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-500/10 dark:text-teal-300">{c.site}</a>
            <a href="https://t.me/CTO_DRS" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full border border-teal-500/40 px-6 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-500/10 dark:text-teal-300">{c.telegram}</a>
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
