"use client";
import { useEffect, useMemo, useState } from "react";
import { SiteChrome, ZapIcon, type Locale } from "./SiteChrome";
import { APK_DOWNLOAD_URL, APP_VERSION, APK_SIZE, WEB_APP_URL, HERO_IMAGE_URL, SECURITY_IMAGE_URL } from "@/lib/site";
import DownloadCounter from "@/components/DownloadCounter";

type Cat = "all" | "privacy" | "social" | "ai" | "organize" | "calls";
const CATS: { id: Cat; ar: string; en: string }[] = [
  { id: "all", ar: "كل المميزات", en: "All features" },
  { id: "privacy", ar: "الخصوصية", en: "Privacy" },
  { id: "social", ar: "مجتمعات وقنوات", en: "Communities" },
  { id: "ai", ar: "وصل AI", en: "Wasl AI" },
  { id: "organize", ar: "تنظيم وبحث", en: "Organize" },
  { id: "calls", ar: "مكالمات", en: "Calls" },
];
const FEATURES: { cat: Exclude<Cat,"all">; hue: number; ar: [string,string]; en: [string,string]; tags: string[] }[] = [
  { cat:"privacy", hue:174, ar:["تشفير طرفي افتراضي","محادثات خاصة مشفّرة من طرف لطرف بمفاتيح على جهازك، ورمز أمان من 60 رقماً للتحقق."], en:["End-to-end encryption by default","Private chats encrypted end to end with keys on your device, and a 60-digit safety number."], tags:["privacy","e2ee","arabic"] },
  { cat:"privacy", hue:190, ar:["رسائل مختفية وعرض مرة واحدة","مؤقّت اختفاء، عرض مرة واحدة، وحماية لقطة الشاشة للمحتوى الحساس."], en:["Disappearing & view-once","Disappearing timers, view-once media, and screenshot protection for sensitive content."], tags:["privacy","disappearing"] },
  { cat:"social", hue:212, ar:["مجتمعات وقنوات عامة","مجتمعات وقنوات عربية تكتشفها وتتابعها، ببحث عربي ذكي يفهم «ال» التعريف."], en:["Communities & public channels","Discover and follow Arabic communities and channels, with smart Arabic search."], tags:["social","channels"] },
  { cat:"social", hue:165, ar:["مجموعات وحالات","مجموعات، حالات بشريط طيفي، وردود فورية على الحالات."], en:["Groups & statuses","Groups, a spectrum status strip, and instant status replies."], tags:["social","groups"] },
  { cat:"ai", hue:185, ar:["وصل AI يفهمك","تلخيص ما فاتك، ردود مقترحة تملأ حقل الكتابة ولا تُرسل، وترجمة بموافقتك الصريحة."], en:["Wasl AI understands you","Catch-up summaries, suggested replies that fill the box and never send, translation with explicit consent."], tags:["ai","arabic"] },
  { cat:"organize", hue:195, ar:["بحث دلالي ووسائط","بحث محلي في رسائلك ووسائطك بفلاتر وتظليل، دون أن يغادر المحتوى جهازك."], en:["Semantic & media search","Local search across messages and media with filters and highlighting, on-device only."], tags:["search","organize"] },
  { cat:"organize", hue:170, ar:["تذكيرات وجدولة","ذكّرني بهذه الرسالة، رسائل مجدولة ومسودات، ومجلدات محادثات."], en:["Reminders & scheduling","Remind me about this message, scheduled messages, drafts, and chat folders."], tags:["organize","reminders"] },
  { cat:"calls", hue:208, ar:["مكالمات وغرف صوتية","مكالمات صوت ومرئية وغرف صوتية بمشاركة شاشة وكتم ضوضاء."], en:["Calls & voice rooms","Voice and video calls and voice rooms with screen sharing and noise suppression."], tags:["calls","voice"] },
];
const FAQ = {
  ar: [["هل وصل شات مجاني؟","نعم، مجاني بالكامل وبلا إعلانات."],["هل محادثاتي مشفّرة؟","المحادثات الخاصة مشفّرة من طرف لطرف افتراضياً. القنوات العامة ليست مشفّرة طرفياً بطبيعتها."],["كيف أثبّت التطبيق؟","حمّل wasl_chat.apk من زر التحميل واسمح بالتثبيت من مصدر غير معروف عند الطلب."],["هل توجد نسخة آيفون؟","قريباً. نسخة الويب متاحة الآن من المتصفح."]],
  en: [["Is Wasl Chat free?","Yes, completely free with no ads."],["Are my chats encrypted?","Private chats are end-to-end encrypted by default. Public channels are not, by nature."],["How do I install it?","Download wasl_chat.apk and allow installation from unknown sources when asked."],["Is there an iPhone version?","Coming soon. The web version works in your browser now."]],
};

function FeatureImage({ src, alt, hue, pos }: { src: string; alt: string; hue: number; pos: string }) {
  const [ok, setOk] = useState(true);
  return (
    <div className="relative aspect-video w-full overflow-hidden border-b border-border" style={{ background: `linear-gradient(135deg, hsl(${hue} 70% 18%), hsl(${hue + 40} 65% 8%))` }}>
      <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
        <span className="wasl-grad grid size-16 place-items-center rounded-2xl text-white shadow-lg shadow-teal-500/30"><ZapIcon className="size-7" /></span>
      </span>
      {ok && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setOk(false)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" style={{ objectPosition: pos }} />
      )}
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal-950/55 via-transparent to-cyan-500/10" />
    </div>
  );
}
export default function HomePage({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const [query, setQuery] = useState("");
  // Header search on other pages lands here as /?q=…#library.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q);
  }, []);
  const [cat, setCat] = useState<Cat>("all");
  const [favs, setFavs] = useState<Set<number>>(new Set());
  const [favOnly, setFavOnly] = useState(false);
  const [expanded, setExpanded] = useState<Set<number>>(new Set());
  // Favourites survive reloads (this browser only, nothing leaves the device).
  useEffect(() => {
    try {
      const raw = localStorage.getItem("wasl-fav-features");
      if (raw) setFavs(new Set(JSON.parse(raw).filter((n: unknown) => typeof n === "number")));
    } catch {}
    const onStorage = (e: StorageEvent) => {
      if (e.key !== "wasl-fav-features") return;
      try { setFavs(new Set(JSON.parse(e.newValue ?? "[]").filter((n: unknown) => typeof n === "number"))); } catch {}
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  const toggleFav = (i: number) => setFavs((prev) => {
    const n = new Set(prev);
    if (n.has(i)) n.delete(i); else n.add(i);
    try { localStorage.setItem("wasl-fav-features", JSON.stringify([...n])); } catch {}
    return n;
  });
  const toggleExpanded = (i: number) => setExpanded((prev) => {
    const n = new Set(prev);
    if (n.has(i)) n.delete(i); else n.add(i);
    return n;
  });
  const shown = useMemo(() => FEATURES.map((f,i)=>({f,i})).filter(({f,i}) =>
    (cat === "all" || f.cat === cat) &&
    (!favOnly || favs.has(i)) &&
    (!query || (ar ? f.ar.join(" ") : f.en.join(" ")).toLowerCase().includes(query.toLowerCase()))), [cat, query, ar, favOnly, favs]);
  const stats = ar
    ? [["التشفير","256-بت"],["رمز الأمان","60 رقماً"],["إعلانات","صفر"]]
    : [["Encryption","256-bit"],["Safety number","60 digits"],["Ads","Zero"]];
  return (
    <SiteChrome locale={locale} query={query} onQuery={setQuery}>
      <main id="main" className="flex-1 pb-24 md:pb-0">
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0"><div className="fx-blob fx-blob--a" /><div className="fx-blob fx-blob--b" /></div>
          <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 text-center sm:pb-16 sm:pt-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3.5 py-1.5 text-xs font-medium text-teal-700 dark:text-teal-300">
              ✦ {ar ? `تطبيق مراسلة عربي مجاني · الإصدار ${APP_VERSION}` : `Free Arabic-first messaging · v${APP_VERSION}`}
            </span>
            <h1 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              {ar ? <>تواصل بلا حدود، <span className="fx-brand-gradient whitespace-nowrap">بخصوصية تامة</span></> : <>Connect without limits, <span className="fx-brand-gradient whitespace-nowrap">in complete privacy</span></>}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {ar ? "محادثات خاصة مشفّرة من طرف لطرف، مجموعات ومجتمعات وقنوات، ومساعد ذكي يفهمك — في تطبيق عربي أولاً بلا إعلانات." : "End-to-end encrypted private chats, groups, communities and channels, and a smart assistant that understands you — Arabic-first, with no ads."}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={APK_DOWNLOAD_URL} className="inline-flex h-12 items-center gap-2 rounded-full border-0 bg-gradient-to-r from-teal-500 to-cyan-500 px-7 text-base font-semibold text-white shadow-lg shadow-teal-500/25 transition-all hover:from-teal-400 hover:to-cyan-400 hover:shadow-teal-500/40">
                ↓ {ar ? "حمّل لأندرويد" : "Download for Android"}
              </a>
              <a href={WEB_APP_URL} className="inline-flex h-12 items-center gap-2 rounded-full border bg-background px-7 text-base font-medium hover:bg-accent">
                {ar ? "استخدم نسخة الويب" : "Use the web app"}
              </a>
            </div>
            <p className="mt-4 text-xs text-muted-foreground" dir="ltr">wasl_chat.apk · {APP_VERSION} · {APK_SIZE} · Android</p>
            <DownloadCounter ar={ar} />
            <dl className="mx-auto mt-12 grid max-w-xl grid-cols-3 divide-x divide-border rounded-2xl border bg-muted/30 py-5 backdrop-blur-sm rtl:divide-x-reverse">
              {stats.map(([label, value]) => (
                <div key={label} className="px-2 sm:px-4">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</dt>
                  <dd className="mt-1 text-xl font-extrabold tabular-nums sm:text-2xl">{value}</dd>
                </div>
              ))}
            </dl>
            <div data-reveal className="wasl-ring relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-[28px] border border-white/10 shadow-[0_30px_80px_-30px_rgba(20,184,166,0.55)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={HERO_IMAGE_URL} alt={ar ? "وصل شات على الهاتف" : "Wasl Chat on a phone"} loading="eager" fetchPriority="high" decoding="async" className="aspect-[16/8] w-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal-950/60 via-transparent to-transparent" />
              <span className="absolute bottom-4 start-4 inline-flex items-center gap-2 rounded-full bg-black/55 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md"><span aria-hidden className="wasl-live-dot size-2 rounded-full bg-teal-300" />{ar ? "وصل شات · عربي أولاً" : "Wasl Chat · Arabic-first"}</span>
            </div>
          </div>
        </section>

        <section data-reveal id="library" className="mx-auto max-w-7xl scroll-mt-28 px-4 pb-20">
          <div className="mb-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-600 dark:text-teal-300">{ar ? "استكشف وصل" : "Explore Wasl"}</p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{ar ? "المميزات" : "Features"}
                  <span className="ms-2.5 align-middle text-sm font-normal tabular-nums text-muted-foreground" role="status">
                    {ar ? `${shown.length} من ${FEATURES.length}` : `${shown.length} of ${FEATURES.length}`}
                  </span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{ar ? "صفِّ حسب ما يهمك — الخصوصية، المجتمعات، الذكاء، التنظيم أو المكالمات." : "Filter by what matters to you — privacy, communities, AI, organization or calls."}</p>
            </div>
            <div className="wasl-ring relative mt-5 overflow-hidden rounded-[26px] border border-white/10 bg-background/55 p-1.5 shadow-[0_18px_50px_-24px_rgba(20,184,166,0.55)] backdrop-blur-xl backdrop-saturate-150">
              <span aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/80 to-transparent" />
              <nav className="no-scrollbar relative flex items-center gap-1.5 overflow-x-auto" aria-label={ar ? "تصفية المميزات" : "Filter features"}>
                {CATS.map((c) => {
                  const active = cat === c.id;
                  const count = c.id === "all" ? FEATURES.length : FEATURES.filter((f) => f.cat === c.id).length;
                  return (
                    <button key={c.id} type="button" aria-pressed={active}
                      onClick={() => { setCat(c.id); if (c.id === "all") { setQuery(""); setFavOnly(false); } }}
                      className={`flex h-12 shrink-0 items-center gap-1.5 rounded-[20px] px-4 text-[13px] font-semibold whitespace-nowrap transition-all duration-300 ${active ? "wasl-grad text-white shadow-lg shadow-teal-500/30" : "text-muted-foreground hover:bg-teal-500/10 hover:text-foreground"}`}>
                      {ar ? c.ar : c.en}
                      <span className={`rounded-full px-1.5 py-px text-[11px] font-bold tabular-nums ${active ? "bg-white/25 text-white" : "bg-teal-500/10 text-teal-700 dark:text-teal-300"}`}>{count}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            {(query || favOnly) && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm" role="status">
                <span className="text-muted-foreground">
                  {ar ? `يُعرض الآن ${shown.length} من ${FEATURES.length}` : `Showing ${shown.length} of ${FEATURES.length}`}
                  {query && (ar ? ` لبحث «${query}»` : ` for “${query}”`)}
                  {favOnly && (ar ? " — المفضلة فقط" : " — favourites only")}
                </span>
                <button type="button" onClick={() => { setQuery(""); setFavOnly(false); setCat("all"); }}
                  className="flex min-h-12 items-center rounded-full border border-teal-500/40 px-4 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-500/10 dark:text-teal-300">
                  {ar ? "مسح البحث والتصفية ✕" : "Clear search & filters ✕"}
                </button>
              </div>
            )}
            <button type="button" aria-pressed={favOnly} onClick={() => setFavOnly((v) => !v)}
              className={`mt-3 flex min-h-12 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${favOnly ? "wasl-grad border-transparent text-white shadow-lg shadow-teal-500/30" : "border-teal-500/30 text-teal-700 hover:bg-teal-500/10 dark:text-teal-300"}`}>
              <span aria-hidden="true">♥</span>
              {ar ? `المفضلة فقط (${favs.size})` : `Favourites only (${favs.size})`}
            </button>
            <p className="mt-2 text-xs text-muted-foreground" role="status">
              {favs.size > 0
                ? (ar ? `♥ ${favs.size} في مفضلتك — محفوظة على هذا الجهاز فقط وتبقى بعد إعادة التحميل.` : `♥ ${favs.size} in your favourites — saved on this device only and kept after reload.`)
                : (ar ? "اضغط ♥ على أي بطاقة لحفظها في مفضلتك على هذا الجهاز." : "Tap ♥ on any card to save it to your favourites on this device.")}
            </p>
          </div>
          {shown.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-20 text-center">
              <h3 className="mt-4 text-lg font-semibold">{ar ? "لا نتائج" : "No results"}</h3>
              <button type="button" onClick={() => { setQuery(""); setCat("all"); setFavOnly(false); }} className="mt-5 h-12 rounded-full border px-5 hover:bg-accent">{ar ? "مسح التصفية" : "Clear filters"}</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map(({ f, i }) => {
                const [title, desc] = ar ? f.ar : f.en;
                const fav = favs.has(i);
                return (
                  <article data-reveal key={title} className="group overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-500/40 hover:shadow-[0_16px_40px_-16px_rgba(20,184,166,0.35)]">
                    <div className="relative">
                      <FeatureImage src={f.cat === "privacy" ? SECURITY_IMAGE_URL : HERO_IMAGE_URL} alt={title} hue={f.hue} pos={["50% 30%","50% 65%","30% 50%","70% 40%"][i % 4]} />
                      <span className="absolute start-2 top-2 z-10 rounded-full border border-white/10 bg-black/70 px-2 py-0.5 text-[11px] font-medium text-zinc-200">{ar ? CATS.find((c) => c.id === f.cat)?.ar : CATS.find((c) => c.id === f.cat)?.en}</span>
                      <button type="button" aria-pressed={fav}
                        aria-label={ar ? (fav ? `إزالة «${title}» من المفضلة` : `إضافة «${title}» إلى المفضلة`) : (fav ? `Remove “${title}” from favourites` : `Add “${title}” to favourites`)}
                        title={ar ? (fav ? "في المفضلة — اضغط للإزالة" : "إضافة إلى المفضلة") : (fav ? "In favourites — tap to remove" : "Add to favourites")}
                        onClick={() => toggleFav(i)}
                        className="absolute end-2 top-2 z-10 flex min-h-12 items-center gap-1.5 rounded-full border border-white/10 bg-black/70 px-3.5 text-sm font-semibold text-zinc-100 transition-all hover:scale-105 hover:text-teal-300">
                        <span aria-hidden="true" className={fav ? "text-teal-400" : ""}>♥</span>
                        {ar ? "مفضلة" : "Favourite"}
                      </button>
                    </div>
                    <div className="space-y-2.5 p-4">
                      <button type="button" aria-expanded={expanded.has(i)} aria-controls={`feature-details-${i}`}
                        aria-label={ar ? `${expanded.has(i) ? "إخفاء" : "عرض"} تفاصيل «${title}»` : `${expanded.has(i) ? "Hide" : "Show"} details of “${title}”`}
                        onClick={() => toggleExpanded(i)}
                        className="flex min-h-12 w-full items-center gap-3 rounded-2xl border border-border/70 bg-gradient-to-br from-teal-500/10 via-transparent to-cyan-500/10 p-2.5 text-start transition-colors hover:border-teal-500/50">
                        <span className="grid size-12 shrink-0 place-items-center rounded-xl text-xl font-extrabold text-white shadow-md" style={{ background: `linear-gradient(135deg, hsl(${f.hue} 70% 45%), hsl(${f.hue + 25} 65% 30%))` }}>{title.slice(0, 1)}</span>
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-[15px] leading-tight font-bold tracking-tight">{title}</h3>
                          <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                            <span className="font-semibold tabular-nums text-emerald-500 dark:text-emerald-400"><bdi dir="ltr">v{APP_VERSION}</bdi></span>
                          </div>
                        </div>
                        <span className={`shrink-0 text-lg text-teal-600 transition-transform duration-300 dark:text-teal-300 ${expanded.has(i) ? "rotate-90 rtl:-rotate-90" : ""}`} aria-hidden="true">{ar ? "‹" : "›"}</span>
                      </button>
                      <p className="line-clamp-2 min-h-[2.4rem] text-[13px] leading-snug text-muted-foreground">{desc}</p>
                      {expanded.has(i) && (
                        <div id={`feature-details-${i}`} className="rounded-2xl border border-teal-500/25 bg-teal-500/5 p-3.5">
                          <p className="text-sm leading-relaxed text-foreground">{desc}</p>
                          <p className="mt-2 text-xs font-semibold text-teal-700 dark:text-teal-300">
                            {ar ? "التصنيف: " : "Category: "}
                            {ar ? CATS.find((c) => c.id === f.cat)?.ar : CATS.find((c) => c.id === f.cat)?.en}
                            {" · "}<bdi dir="ltr">v{APP_VERSION}</bdi>
                          </p>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {f.tags.map((tag) => (<span key={tag} className="rounded-full bg-secondary px-2 py-0 text-[11px] font-medium text-secondary-foreground">{tag}</span>))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section data-reveal className="mx-auto max-w-7xl px-4 pb-20" aria-label={ar ? "جولة بصرية" : "Visual tour"}>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-600 dark:text-teal-300">{ar ? "جولة بصرية" : "Visual tour"}</p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{ar ? "وصل كما يبدو" : "Wasl at a glance"}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{ar ? "صورتا هوية وصل الحقيقيتان من موقعنا، بقصّات مختلفة. لقطات شاشة حقيقية من داخل المحادثات قادمة — لن نعرض صوراً مولّدة على أنها لقطات تطبيق." : "Our two real Wasl identity images, in different crops. Real in-chat screenshots are coming — we will not pass generated images off as app screenshots."}</p>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              { src: HERO_IMAGE_URL, pos: "50% 25%", scale: "scale-110", t: ar ? "هوية وصل" : "Wasl identity", d: ar ? "الصورة الرئيسية الرسمية لوصل شات." : "The official Wasl Chat hero image." },
              { src: SECURITY_IMAGE_URL, pos: "50% 50%", scale: "scale-100", t: ar ? "الخصوصية أولاً" : "Privacy first", d: ar ? "صورة الأمان الرسمية — تشفير طرفي وحماية محتوى." : "The official security image — end-to-end encryption and content protection." },
              { src: HERO_IMAGE_URL, pos: "75% 70%", scale: "scale-150", t: ar ? "عربي أولاً" : "Arabic-first", d: ar ? "قصّة مقرّبة من صورة الهوية نفسها." : "A close crop of the same identity image." },
            ].map((it) => (
              <figure key={it.t} className="group overflow-hidden rounded-2xl border bg-card shadow-sm">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.src} alt={it.t} loading="lazy" decoding="async" className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${it.scale}`} style={{ objectPosition: it.pos }} onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal-950/55 via-transparent to-transparent" />
                </div>
                <figcaption className="p-4">
                  <p className="text-sm font-bold">{it.t}</p>
                  <p className="mt-1 text-[13px] leading-snug text-muted-foreground">{it.d}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-20">
          <h2 className="mb-5 text-xl font-bold tracking-tight">{ar ? "الأسئلة الشائعة" : "FAQ"}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FAQ[locale].map(([q, a]) => (
              <details key={q} className="rounded-2xl border border-border/70 bg-muted/30 p-4">
                <summary className="flex min-h-12 cursor-pointer items-center text-sm font-semibold">{q}</summary>
                <p className="mt-1 text-sm text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl border bg-muted/30 p-8 text-center">
            <h2 className="text-2xl font-extrabold tracking-tight">{ar ? <>جاهز تتواصل <span className="fx-brand-gradient">بخصوصية؟</span></> : <>Ready to chat <span className="fx-brand-gradient">privately?</span></>}</h2>
            <a href={APK_DOWNLOAD_URL} className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 px-7 text-base font-semibold text-white shadow-lg shadow-teal-500/25 transition-all hover:from-teal-400 hover:to-cyan-400">↓ {ar ? "حمّل وصل شات" : "Download Wasl Chat"}</a>
            <p className="text-xs text-muted-foreground" dir="ltr">wasl_chat.apk · {APP_VERSION} · {APK_SIZE}</p>
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
