"use client";
import { SiteChrome, type Locale } from "./SiteChrome";
import { CONTACT_EMAIL, PRIVACY_URL, SECURITY_IMAGE_URL } from "@/lib/site";

// Honest trust page: only claims already made on the site / privacy summary.
// Anything not yet true (named protocol, independent audit, open source,
// published server locations) is listed as roadmap, never as fact.
const COPY = {
  ar: {
    badge: "أمان وخصوصية بلا مبالغة",
    titleA: "الأمان و",
    titleB: "الثقة",
    intro: "ما هو مشفّر فعلاً، وما ليس مشفّراً، وما لا ندّعيه بعد. حدود واضحة خير من وعود كبيرة.",
    stats: [["التشفير", "256-بت"], ["رقم الأمان", "60 رقماً"], ["إعلانات وبيع بيانات", "صفر"]],
    yesTitle: "مشفر من طرف لطرف",
    yes: [
      ["المحادثات الخاصة", "مشفّرة من طرف لطرف بمفاتيح على جهازك؛ لا نستطيع قراءة محتواها."],
      ["رقم أمان من 60 رقماً", "قارنه مع الطرف الآخر خارج التطبيق للتأكد أن لا أحد ينتحل أو يعترض."],
      ["محتوى حساس محمي", "رسائل مختفية ووسائط «عرض مرة واحدة» وحماية من لقطة الشاشة داخل التطبيق. تنبيه صادق: لا تقنية تمنع تصوير الشاشة بكاميرا أخرى."],
    ],
    noTitle: "ليس مشفراً من طرف لطرف",
    no: [
      ["القنوات العامة", "منشورة للعامة بطبيعتها، فهي ليست مشفّرة من طرف لطرف. عامل كل ما تنشره فيها كمنشور عام."],
      ["بيانات التشغيل الأساسية", "لا ندّعي «صفر بيانات وصفية»: تشغيل الحساب وتوصيل الرسائل يتطلب بيانات حساب وتوجيه أساسية، وهي محكومة بسياسة الخصوصية."],
    ],
    aiTitle: "ذكاء اصطناعي بحدودك",
    ai: [
      ["اقتراحات لا تُرسل أبداً", "الرد المقترح يملأ خانة الكتابة فقط؛ الإرسال قرارك من زر الإرسال المعتاد."],
      ["ترجمة بموافقة صريحة", "لا يُرسل نص قناة إلى خدمة ترجمة أو ذكاء اصطناعي إلا بموافقتك الصريحة قبل الإرسال."],
      ["بحث دلالي محلي", "البحث في رسائلك ووسائطك يعمل على جهازك؛ المحتوى لا يغادر الجهاز لأجل البحث."],
    ],
    dataTitle: "بياناتك ومعالجوها",
    data: [
      ["لا إعلانات ولا بيع بيانات", "لا نعرض إعلانات ولا نبيع بياناتك. نموذج الاستدامة النهائي لم يُحسم بعد، وما نلتزم به أن لا يكون بيع بياناتك."],
      ["المعالجون المذكورون", "تذكر سياسة الخصوصية Supabase وFirebase كمعالجين لتشغيل الخدمة، وخدمات ذكاء اصطناعي بموافقتك فقط. النص الكامل المعتمد هو المرجع لأي تفصيل."],
      ["حذف وحقوق PDPL", "يمكنك حذف حسابك وتُحذف بياناتك خلال 30 يوماً، ولك وفق نظام حماية البيانات الشخصية السعودي PDPL الوصول إلى بياناتك وتصحيحها وحذفها."],
    ],
    roadmapTitle: "ما لا ندّعيه بعد — خارطة شفافية",
    roadmapIntro: "هذه بنود لم تتحقق بعد، ونذكرها صراحة بدل تلميعها:",
    roadmap: [
      "نشر اسم بروتوكول التشفير ووثيقته التقنية كاملة.",
      "تدقيق أمني مستقل من جهة خارجية ونشر نتيجته.",
      "فتح مصدر التطبيق أو أجزاء منه للفحص العام.",
      "نشر مواقع الخوادم وسياسة احتفاظ تفصيلية بالبيانات الوصفية.",
      "أتمتة نشر بصمة التحقق مع كل إصدار تلقائياً (بصمة الإصدار الحالي منشورة الآن في صفحة التحميل).",
    ],
    report: "وجدت ثغرة أو عندك سؤال أمني؟ راسلنا:",
    privacy: "سياسة الخصوصية",
    full: "النص الكامل المعتمد",
    checksum: "بصمة تحقق الإصدار الحالي",
  },
  en: {
    badge: "Security and privacy, without exaggeration",
    titleA: "Security & ",
    titleB: "Trust",
    intro: "What is actually encrypted, what is not, and what we do not claim yet. Clear limits beat big promises.",
    stats: [["Encryption", "256-bit"], ["Safety number", "60 digits"], ["Ads & data selling", "Zero"]],
    yesTitle: "End-to-end encrypted",
    yes: [
      ["Private chats", "Encrypted end to end with keys on your device; we cannot read their content."],
      ["60-digit safety number", "Compare it with the other person outside the app to confirm nobody is impersonating or intercepting."],
      ["Sensitive content protected", "Disappearing messages, view-once media, and in-app screenshot protection. Honest note: no technology stops a second camera photographing the screen."],
    ],
    noTitle: "Not end-to-end encrypted",
    no: [
      ["Public channels", "Public by nature, so they are not end-to-end encrypted. Treat anything you post there as a public post."],
      ["Basic operating data", "We do not claim “zero metadata”: running accounts and delivering messages requires basic account and routing data, governed by the privacy policy."],
    ],
    aiTitle: "AI within your limits",
    ai: [
      ["Suggestions never send", "A suggested reply only fills the writing box; sending is your decision from the usual send button."],
      ["Translation with explicit consent", "Channel text is never sent to a translation or AI service without your explicit consent before sending."],
      ["Local semantic search", "Search across your messages and media runs on your device; content does not leave it for search."],
    ],
    dataTitle: "Your data and its processors",
    data: [
      ["No ads, no data selling", "We show no ads and do not sell your data. The final sustainability model is not settled yet; what we commit to is that it will not be selling your data."],
      ["Named processors", "The privacy policy names Supabase and Firebase as processors running the service, and AI services only with your consent. The full approved text governs any detail."],
      ["Deletion and PDPL rights", "You can delete your account and your data is removed within 30 days. Under Saudi PDPL you can access, correct, and delete your data."],
    ],
    roadmapTitle: "What we do not claim yet — transparency roadmap",
    roadmapIntro: "These are not true yet, and we say so plainly instead of polishing them:",
    roadmap: [
      "Publishing the encryption protocol's name and full technical document.",
      "An independent external security audit and publishing its result.",
      "Open-sourcing the app or parts of it for public inspection.",
      "Publishing server locations and a detailed metadata retention policy.",
      "Automating checksum publishing with every release (the current release checksum is now published on the download page).",
    ],
    report: "Found a vulnerability or have a security question? Email us:",
    privacy: "Privacy policy",
    full: "Full approved text",
    checksum: "Current release checksum",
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

export default function SecurityPage({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const c = COPY[locale];
  const base = ar ? "" : "/en";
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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SECURITY_IMAGE_URL} alt={ar ? "حماية وخصوصية وصل شات" : "Wasl Chat security and privacy"} loading="lazy" decoding="async" className="wasl-ring mb-8 aspect-[16/8] w-full rounded-[24px] border border-white/10 object-cover shadow-[0_24px_60px_-24px_rgba(20,184,166,0.5)]" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
          <h2 className="mb-3 text-xl font-extrabold">{c.yesTitle}</h2>
          <Cards items={c.yes} />
          <h2 className="mb-3 mt-10 text-xl font-extrabold">{c.noTitle}</h2>
          <Cards items={c.no} />
          <h2 className="mb-3 mt-10 text-xl font-extrabold">{c.aiTitle}</h2>
          <Cards items={c.ai} />
          <h2 className="mb-3 mt-10 text-xl font-extrabold">{c.dataTitle}</h2>
          <Cards items={c.data} />
          <div className="mt-10 rounded-[24px] border border-amber-500/30 bg-amber-500/5 p-5">
            <h2 className="text-xl font-extrabold">{c.roadmapTitle}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{c.roadmapIntro}</p>
            <ul className="mt-3 list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-muted-foreground">
              {c.roadmap.map((item) => (<li key={item}>{item}</li>))}
            </ul>
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            {c.report}{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-12 items-center font-semibold text-teal-600 underline-offset-4 hover:underline dark:text-teal-300">{CONTACT_EMAIL}</a>
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <a href={`${base}/download#checksum`} className="inline-flex h-12 items-center rounded-full border border-teal-500/40 px-6 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-500/10 dark:text-teal-300">{c.checksum}</a>
            <a href={`${base}/privacy`} className="inline-flex h-12 items-center rounded-full border border-teal-500/40 px-6 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-500/10 dark:text-teal-300">{c.privacy}</a>
            <a href={PRIVACY_URL} className="inline-flex h-12 items-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 px-6 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition-all hover:from-teal-400 hover:to-cyan-400">{c.full}</a>
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
