"use client";
import { SiteChrome, type Locale } from "./SiteChrome";

// Owner-approved vision, 2026-12-20: Wasl is the Arab's digital home —
// every need in one place without selling attention or data. Three bets:
// trust proven not claimed, intelligence that respects its owner's limits,
// and a network that grows by inviting people, not by ads. Success is the
// escapee from other apps saying "I found my place". Owner note
// 2026-12-20: Wasl becomes a DRS company product with continuity and a
// team, not a solo developer project — phrased as future, honestly.
const COPY = {
  ar: {
    badge: "رؤيتنا",
    titleA: "وصل: البيت الرقمي ",
    titleB: "للعربي",
    intro: "لا تطبيق محادثة آخر، بل المكان الذي يقضي فيه العربي كل طلباته: كلامه وأهله وعمله وذكاءه، في مكان واحد، بلا أن يبيع انتباهه أو بياناته.",
    homeTitle: "بيت واحد، كل طلباتك",
    home: [
      ["كلامك وأهلك", "محادثات ومجموعات وحالات ومكالمات وغرف صوتية، عربي أولاً باتجاه وبحث وذكاء يفهم لغتك."],
      ["عملك ومجتمعاتك", "قنوات ومجتمعات وبوتات ومجلدات وتذكيرات وجدولة، حتى لا تتشتت حياتك بين عشرة تطبيقات."],
      ["ذكاؤك بحدودك", "تلخيص ما فاتك واقتراح ردود وترجمة وبحث دلالي محلي، تعمل لخدمتك لا لاستغلالك."],
    ],
    betsTitle: "ثلاثة رهانات لا نساوم عليها",
    bets: [
      ["١. ثقة تُثبت، لا تُدّعى", "حدود صريحة لما هو مشفر وما ليس، بصمة تحقق لكل إصدار، وخارطة شفافية لما لا ندّعيه بعد. لا شعارات بلا دليل."],
      ["٢. ذكاء يحترم حدود صاحبه", "اقتراحات تملأ خانة الكتابة ولا تُرسل أبداً، ترجمة بموافقة صريحة قبل أي إرسال، وبوتات اختيارية مطفية افتراضياً بيد مالكها."],
      ["٣. شبكة تنمو بدعوة الناس، لا بالإعلانات", "لا إعلانات ولا بيع بيانات. يكبر وصل حين يدعو كل مستخدم ناسه، لأن المكان الذي يجمع الأهل لا يحتاج أن يشتري انتباههم."],
    ],
    successTitle: "ما النجاح عندنا؟",
    success: "ليس عدد التحميلات. النجاح أن يهرب مستخدم من كل التطبيقات، ملّاً منها، فيصل إلى وصل ويقول: «وجدت مكاني». كل قرار في المنتج يُقاس بهذه الجملة.",
    promisesTitle: "وعودنا العملية",
    promises: [
      "لا رقم هاتف قسري ولا إعلانات ولا بيع بيانات.",
      "خصوصية بحدود معلنة، وأدلة تنمو مع كل إصدار.",
      "ذكاء عربي منضبط: يقترح ويساعد، ولا يرسل ولا يقرأ بلا إذنك.",
      "تكامل وتميّز: كل طلباتك في بيت واحد بدل التنقل بين التطبيقات.",
    ],
    companyTitle: "من يقف خلف وصل؟",
    company: "وصل شات في طريقه ليصبح ملكاً لشركة DRS ومنتجها، باستمرارية وفريق، لا مشروع مطور فردي يتوقف بتوقفه. نبني هذا الانتقال بصدق خطوة خطوة، حتى يكون البيت الذي تثق به قائماً على مؤسسة تدوم.",
    ctaDownload: "حمّل وصل وجرّبه",
    ctaSecurity: "الأمان والثقة",
    ctaInvite: "ادعُ ناسك",
    ctaDevelopers: "المطورون والبوتات",
  },
  en: {
    badge: "Our vision",
    titleA: "Wasl: the Arab's ",
    titleB: "digital home",
    intro: "Not another chat app, but the place where an Arab gets everything done: conversations, family, work, and intelligence, in one place, without selling their attention or data.",
    homeTitle: "One home, every need",
    home: [
      ["Your words and your people", "Chats, groups, statuses, calls, and voice rooms — Arabic first in direction, search, and intelligence that understands your language."],
      ["Your work and communities", "Channels, communities, bots, folders, reminders, and scheduling, so your life is not scattered across ten apps."],
      ["Your intelligence, within your limits", "Catch-up summaries, reply suggestions, translation, and local semantic search that serve you, never exploit you."],
    ],
    betsTitle: "Three bets we never compromise",
    bets: [
      ["1. Trust proven, not claimed", "Explicit limits on what is encrypted and what is not, a verification fingerprint for every release, and a transparency roadmap for what we do not claim yet. No slogans without evidence."],
      ["2. Intelligence that respects its owner", "Suggestions fill the writing box and never send, translation only with explicit consent before any send, and bots that are opt-in and off by default in their owner's hands."],
      ["3. A network grown by inviting people, not ads", "No ads and no selling data. Wasl grows when each user invites their people, because a place that gathers family never needs to buy their attention."],
    ],
    successTitle: "What is success to us?",
    success: "Not the download count. Success is a user fleeing every other app, tired of them all, arriving at Wasl and saying: \"I found my place.\" Every product decision is measured against that sentence.",
    promisesTitle: "Our practical promises",
    promises: [
      "No forced phone number, no ads, no selling data.",
      "Privacy with declared limits, and evidence that grows with every release.",
      "Disciplined Arabic intelligence: it suggests and helps, and never sends or reads without your permission.",
      "Integration and distinction: everything you need in one home instead of hopping between apps.",
    ],
    companyTitle: "Who stands behind Wasl?",
    company: "Wasl Chat is on its way to becoming a product owned by DRS the company, with continuity and a team — not a solo developer project that stops when one person stops. We are building that transition honestly, step by step, so the home you trust stands on an institution that lasts.",
    ctaDownload: "Download Wasl and try it",
    ctaSecurity: "Security & Trust",
    ctaInvite: "Invite your people",
    ctaDevelopers: "Developers & Bots",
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

export default function VisionPage({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const base = locale === "ar" ? "" : "/en";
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
          </div>
        </section>
        <section data-reveal className="mx-auto max-w-3xl px-4 pb-20">
          <h2 className="mb-3 text-xl font-extrabold">{c.homeTitle}</h2>
          <Cards items={c.home} />
          <h2 className="mb-3 mt-10 text-xl font-extrabold">{c.betsTitle}</h2>
          <Cards items={c.bets} />
          <div className="mt-10 rounded-[24px] border border-teal-500/30 bg-teal-500/5 p-5 text-center">
            <h2 className="text-xl font-extrabold">{c.successTitle}</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{c.success}</p>
          </div>
          <div className="mt-10 rounded-[24px] border border-border/70 bg-muted/30 p-5">
            <h2 className="text-xl font-extrabold">{c.companyTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.company}</p>
          </div>
          <h2 className="mb-3 mt-10 text-xl font-extrabold">{c.promisesTitle}</h2>
          <ul className="list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-muted-foreground">
            {c.promises.map((item) => (<li key={item}>{item}</li>))}
          </ul>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={`${base}/download`} className="inline-flex h-12 items-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 px-6 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition-all hover:from-teal-400 hover:to-cyan-400">{c.ctaDownload}</a>
            <a href={`${base}/security`} className="inline-flex h-12 items-center rounded-full border border-teal-500/40 px-6 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-500/10 dark:text-teal-300">{c.ctaSecurity}</a>
            <a href={`${base}/download#invite`} className="inline-flex h-12 items-center rounded-full border border-teal-500/40 px-6 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-500/10 dark:text-teal-300">{c.ctaInvite}</a>
            <a href={`${base}/developers`} className="inline-flex h-12 items-center rounded-full border border-teal-500/40 px-6 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-500/10 dark:text-teal-300">{c.ctaDevelopers}</a>
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
