import { APK_DOWNLOAD_URL, APK_SIZE, APP_VERSION, CONTACT_EMAIL, WEB_APP_URL } from "@/lib/site";
import { Backdrop, Footer, Header, Logo, type Locale } from "./SiteChrome";
import { AiDemo, CountUp, FeatureTabs, Glow, LiveChat, Reveal, type Tab } from "./Interactive";

const c = {
  ar: {
    eyebrow: "تطبيق مراسلة عربي مجاني · بلا إعلانات · بلا بيع بيانات",
    titleA: "تواصل بلا حدود،",
    titleB: "بخصوصية تامة",
    intro: "محادثات خاصة مشفّرة من طرف لطرف، مجموعات ومجتمعات وقنوات، ومساعد ذكي يفهمك — في تطبيق عربي أولاً صُمم ليُحسد عليه.",
    download: "حمّل لأندرويد",
    web: "أو استخدم نسخة الويب ←",
    meta: `الإصدار ${APP_VERSION} · ${APK_SIZE} · أندرويد · مجاني · آيفون قريباً`,
    badges: ["تشفير طرفي", "مجاني 100%", "بدون إعلانات", "عربي أولاً", "وصل AI"],
    phoneName: "سارة",
    phoneStatus: "متصلة الآن · مشفّرة 🔐",
    typing: "يكتب الآن",
    msgs: [
      { who: "them" as const, text: "وصلت الرسائل مشفّرة؟ 🔐" },
      { who: "me" as const, text: "من طرف لطرف، ومفتاحي على جهازي فقط." },
      { who: "them" as const, text: "والمجتمع والقناة جاهزان للإطلاق 🚀" },
      { who: "ai" as const, text: "وصل AI: لخّصت لك المحادثة في سطرين ✦" },
      { who: "me" as const, text: "كل شيء في وصل واحد." },
    ],
    marquee: ["تشفير من طرف لطرف", "مجتمعات وقنوات", "وصل AI", "رسائل مختفية", "مجموعات خاصة", "بدون إعلانات", "عربي أولاً", "نسخة احتياطية مشفّرة"],
    stats: [
      { v: 256, s: "-بت", label: "تشفير AES-GCM للمحادثات الخاصة" },
      { v: 60, s: "", label: "رقماً في رمز الأمان للتحقق من الطرف الآخر" },
      { v: 48, s: " ساعة", label: "مهلة تعديل رسائلك بعد إرسالها" },
      { v: 0, s: "", label: "إعلانات · صفر بيع لبياناتك" },
    ],
    featuresEyebrow: "المميزات",
    featuresTitle: "كل ما تحتاجه، في تطبيق واحد يُحسد عليه",
    featuresSub: "من المحادثة الخاصة إلى المجتمع الكامل، دون التضحية بالخصوصية أو السرعة أو الجمال.",
    features: [
      ["🔐", "محادثات خاصة مشفّرة", "الرسائل الفردية والمجموعات الخاصة مشفّرة من طرف لطرف تلقائياً، ومفتاحك لا يغادر جهازك أبداً.", true],
      ["👥", "مجموعات بإدارة كاملة", "مشرفون، إضافة وإزالة أعضاء، وتغيير مفاتيح التشفير تلقائياً عند خروج أحد.", false],
      ["🌐", "مجتمعات وقنوات", "مجتمعات بغرف متعددة، وقنوات عامة للإعلانات والمتابعين.", false],
      ["🖼️", "صور وفيديو وملفات", "حتى 24 ميغابايت للملف، ورسائل صوتية واضحة.", false],
      ["✏️", "تفاعل ورد وتعديل", "ردود دقيقة، تفاعلات، تعديل خلال 48 ساعة، وحذف للجميع.", false],
      ["⏳", "رسائل مختفية", "تختفي بعد يوم أو أسبوع أو 90 يوماً، على طريقتك.", false],
      ["💬", "مؤشرات حية", "يكتب الآن، متصل، ومقروء — لحظة بلحظة.", false],
      ["📌", "تنظيم ذكي", "تثبيت وكتم وأرشفة وبحث ونجوم وإعادة توجيه.", false],
    ] as [string, string, string, boolean][],
    showcaseEyebrow: "عرض تفاعلي",
    showcaseTitle: "جرّب الإحساس قبل أن تحمّل",
    showcaseSub: "تنقّل بين العوالم الأربعة داخل وصل شات.",
    tabs: [
      { id: "private", label: "محادثة خاصة", icon: "🔐", title: "حديثك يبقى بينكما فقط", body: "تشفير طرفي تلقائي بمفاتيح على جهازك، ورمز أمان من 60 رقماً أو QR للتحقق من هوية الطرف الآخر.", points: ["X25519 + AES-256-GCM", "رسائل مختفية وعرض لمرة واحدة", "نسخة احتياطية مشفّرة بكلمة سرك"], preview: ["أهلاً! جربت وصل شات؟", "نعم، والمحادثة مشفّرة بالكامل 🔐", "مفتاحي على جهازي فقط", "هذا هو الأمان الحقيقي ✓✓"] },
      { id: "community", label: "مجتمع وقناة", icon: "🌐", title: "مجتمعك كله تحت سقف واحد", body: "غرف متعددة للمواضيع، وقنوات عامة تصل إعلاناتها لمتابعيك، بإدارة مشرفين كاملة.", points: ["غرف موضوعية بلا حدود عملية", "قنوات إعلانات للمتابعين", "إشراف وأدوات إدارة"], preview: ["📢 القناة: أطلقنا اليوم!", "💬 غرفة النقاش تشتعل", "🎉 أهلاً بالأعضاء الجدد", "كل شيء منظم في مكان واحد"] },
      { id: "ai", label: "وصل AI", icon: "✦", title: "مساعد يفهمك، بموافقتك فقط", body: "اسأل، لخّص، ترجم — ولا يُرسل أي نص من محادثاتك إلى الذكاء الاصطناعي إلا بعد موافقتك الصريحة.", points: ["تلخيص بموافقتك فقط", "ترجمة فورية لأي رسالة", "إجابات عربية طبيعية"], preview: ["✦ لخّص لي آخر 50 رسالة", "الخلاصة: اتفقتم على الإطلاق الخميس", "✦ ترجم هذه الرسالة", "تمت الترجمة فوراً 🌍"] },
      { id: "organize", label: "تنظيم وبحث", icon: "📌", title: "لا تضيع رسالة أبداً", body: "تثبيت وكتم وأرشفة وبحث فوري ونجوم للمهم، حتى تبقى محادثاتك تحت سيطرتك دائماً.", points: ["تثبيت حتى 5 محادثات", "بحث فوري في الرسائل", "أرشفة وكتم بلمسة"], preview: ["📌 المحادثة مثبّتة في الأعلى", "⭐ رسالة مهمة محفوظة", "🔍 وجدتها في ثانية", "كل شيء تحت السيطرة"] },
    ] as Tab[],
    privacyEyebrow: "الخصوصية والأمان",
    privacyTitle: "خصوصيتك أولاً، بلا مساومة",
    privacy: [
      ["تشفير من طرف لطرف", "X25519 وAES-256-GCM للمحادثات الخاصة والمجموعات الخاصة."],
      ["رمز أمان من 60 رقماً", "للتحقق من هوية الطرف الآخر أو عبر رمز QR."],
      ["نسخة احتياطية مشفّرة", "لمفاتيحك، بكلمة سر تعرفها أنت فقط."],
      ["تحقق بخطوتين (TOTP)", "وتسجيل دخول بحساب Google."],
    ],
    privacyNote: "بصراحة كاملة: التشفير من طرف لطرف يشمل المحادثات الخاصة والمجموعات الخاصة فقط. القنوات العامة والمجتمعات ومحادثات البوتات وما ترسله إلى Wasl AI غير مشفّرة من طرف لطرف، ويرى الخادم البيانات الوصفية (من راسل من ومتى).",
    privacyLink: "اقرأ سياسة الخصوصية كاملة",
    privacyHref: "/privacy",
    aiEyebrow: "وصل AI",
    aiTitle: "مساعدك الذكي داخل التطبيق",
    aiSub: "اسأله أي شيء، لخّص محادثة طويلة بموافقتك فقط، وترجم أي رسالة بلمسة واحدة. جرّب الأمثلة:",
    aiPrompts: [
      { q: "لخّص محادثتي", a: "✦ بموافقتك فقط: «اتفق الفريق على الإطلاق يوم الخميس، وسارة تتابع التصميم، وأحمد يراجع النصوص.» — لا يُرسل أي نص قبل أن توافق." },
      { q: "ترجم رسالة", a: "✦ «See you at the launch tomorrow» ← «أراك في الإطلاق غداً» — ترجمة فورية داخل المحادثة بلمسة واحدة." },
      { q: "اسأل أي شيء", a: "✦ اسأل وصل AI عن أي موضوع واحصل على إجابة عربية واضحة، دون مغادرة التطبيق." },
    ],
    compareEyebrow: "المقارنة",
    compareTitle: "لماذا وصل شات؟",
    compareSub: "مقارنة صادقة بالميزات المعلنة، دون مبالغة.",
    compareHead: ["الميزة", "وصل شات", "واتساب", "تيليجرام", "سيجنال"],
    compareRows: [
      ["تشفير طرفي افتراضي للمحادثات الخاصة", "✓", "✓", "جزئي*", "✓"],
      ["مجتمعات وقنوات عامة", "✓", "✓", "✓", "—"],
      ["مساعد ذكاء اصطناعي مدمج", "✓", "جزئي†", "بوتات", "—"],
      ["عربي أولاً بالتصميم", "✓", "—", "—", "—"],
      ["بدون إعلانات", "✓", "✓", "جزئي", "✓"],
      ["مجاني بالكامل", "✓", "✓", "جزئي", "✓"],
    ],
    compareNote: "* تيليجرام: التشفير الطرفي للمحادثات السرية فقط. † مساعد Meta AI متاح في مناطق محدودة. المقارنة حسب الميزات المعلنة وقت كتابة الصفحة وقد تتغير.",
    stepsTitle: "أربع خطوات وتبدأ المحادثة",
    steps: [
      ["حمّل التطبيق", `ملف wasl_chat.apk بحجم ${APK_SIZE} من زر التحميل هنا مباشرة.`],
      ["افتح الملف واسمح بالتثبيت", "من مصادر غير معروفة، لأن التوزيع من موقعنا قبل Google Play."],
      ["سجّل حسابك", "ببريدك أو بحساب Google."],
      ["احفظ كلمة سر النسخة الاحتياطية", "ثم ابدأ المحادثة بخصوصية تامة."],
    ],
    faqTitle: "أسئلة يطرحها الجميع",
    faqs: [
      ["هل وصل شات مجاني؟", "نعم، مجاني بالكامل وبدون إعلانات وبدون بيع بيانات."],
      ["هل يوجد على آيفون؟", "ليس بعد، النسخة الحالية لأندرويد فقط وآيفون قادم."],
      ["هل المكالمات متوفرة؟", "ليست متوفرة حالياً وهي ضمن الخطط القادمة."],
      ["هل محادثاتي آمنة؟", "المحادثات الخاصة والمجموعات الخاصة مشفّرة من طرف لطرف تلقائياً، ولا نستطيع قراءة محتواها. القنوات والمجتمعات غير مشفّرة من طرف لطرف."],
      ["لماذا يطلب أندرويد السماح بالتثبيت؟", "لأن التطبيق يُوزّع من موقعنا مباشرة قبل نشره على Google Play."],
      ["ماذا لو نسيت كلمة سر النسخة الاحتياطية؟", "لا يمكن استرجاعها، ولن تتمكن من قراءة الرسائل المشفّرة القديمة على جهاز جديد."],
      ["كيف أتواصل معكم؟", `عبر البريد ${CONTACT_EMAIL}.`],
    ],
    ctaTitle: "جاهز تبدأ؟",
    ctaSub: "حمّل وصل شات الآن وابدأ محادثتك الأولى بخصوصية تامة.",
  },
  en: {
    eyebrow: "Free Arabic-first messaging · No ads · No data selling",
    titleA: "Connect without limits,",
    titleB: "with total privacy",
    intro: "End-to-end encrypted private chats, groups, communities and channels, and an AI assistant that understands you — Arabic-first, designed to be envied.",
    download: "Download for Android",
    web: "Or use the web version →",
    meta: `Version ${APP_VERSION} · ${APK_SIZE} · Android · Free · iPhone soon`,
    badges: ["End-to-end encrypted", "100% free", "No ads", "Arabic-first", "Wasl AI"],
    phoneName: "Sara",
    phoneStatus: "Online · Encrypted 🔐",
    typing: "Typing",
    msgs: [
      { who: "them" as const, text: "Are messages encrypted? 🔐" },
      { who: "me" as const, text: "End to end — my key never leaves my device." },
      { who: "them" as const, text: "Community and channel are ready 🚀" },
      { who: "ai" as const, text: "Wasl AI: summarized this chat in two lines ✦" },
      { who: "me" as const, text: "Everything in one Wasl." },
    ],
    marquee: ["End-to-end encryption", "Communities & channels", "Wasl AI", "Disappearing messages", "Private groups", "No ads", "Arabic-first", "Encrypted backup"],
    stats: [
      { v: 256, s: "-bit", label: "AES-GCM encryption for private chats" },
      { v: 60, s: "", label: "digits in the safety number to verify the other side" },
      { v: 48, s: "h", label: "window to edit your sent messages" },
      { v: 0, s: "", label: "ads · zero data selling" },
    ],
    featuresEyebrow: "Features",
    featuresTitle: "Everything you need, in one enviable app",
    featuresSub: "From a private chat to a full community, without giving up privacy, speed, or beauty.",
    features: [
      ["🔐", "Encrypted private chats", "One-to-one chats and private groups are end-to-end encrypted automatically; your key never leaves your device.", true],
      ["👥", "Fully managed groups", "Admins, member controls, and automatic key rotation when someone leaves.", false],
      ["🌐", "Communities & channels", "Multi-room communities and public channels for announcements and followers.", false],
      ["🖼️", "Photos, video & files", "Up to 24 MB per file, plus clear voice notes.", false],
      ["✏️", "React, reply, edit", "Precise replies, reactions, 48-hour editing, delete for everyone.", false],
      ["⏳", "Disappearing messages", "Gone after a day, a week, or 90 days — your way.", false],
      ["💬", "Live indicators", "Typing, online, and read — moment by moment.", false],
      ["📌", "Smart organization", "Pin, mute, archive, search, star, and forward.", false],
    ] as [string, string, string, boolean][],
    showcaseEyebrow: "Interactive showcase",
    showcaseTitle: "Feel it before you download",
    showcaseSub: "Move between the four worlds inside Wasl Chat.",
    tabs: [
      { id: "private", label: "Private chat", icon: "🔐", title: "Your words stay between you two", body: "Automatic end-to-end encryption with keys on your device, plus a 60-digit safety number or QR to verify the other side.", points: ["X25519 + AES-256-GCM", "Disappearing and view-once messages", "Encrypted backup with your password"], preview: ["Hey! Tried Wasl Chat?", "Yes — fully encrypted 🔐", "My key stays on my device", "That is real security ✓✓"] },
      { id: "community", label: "Community & channel", icon: "🌐", title: "Your whole community, one roof", body: "Topic rooms and public channels that reach your followers, with full admin controls.", points: ["Topic rooms without practical limits", "Announcement channels for followers", "Moderation and admin tools"], preview: ["📢 Channel: we launched today!", "💬 Discussion room is buzzing", "🎉 Welcome, new members", "Everything organized in one place"] },
      { id: "ai", label: "Wasl AI", icon: "✦", title: "An assistant that understands — with consent", body: "Ask, summarize, translate — and no chat text is ever sent to the AI without your explicit consent.", points: ["Summaries only with your consent", "Instant message translation", "Natural Arabic answers"], preview: ["✦ Summarize the last 50 messages", "Summary: launch agreed for Thursday", "✦ Translate this message", "Translated instantly 🌍"] },
      { id: "organize", label: "Organize & search", icon: "📌", title: "Never lose a message again", body: "Pin, mute, archive, instant search and stars for what matters, so your chats stay under your control.", points: ["Pin up to 5 chats", "Instant message search", "Archive and mute in one tap"], preview: ["📌 Chat pinned on top", "⭐ Important message starred", "🔍 Found it in a second", "Everything under control"] },
    ] as Tab[],
    privacyEyebrow: "Privacy & security",
    privacyTitle: "Your privacy first, no compromises",
    privacy: [
      ["End-to-end encryption", "X25519 and AES-256-GCM for private chats and private groups."],
      ["60-digit safety number", "Verify the other side, or scan a QR code."],
      ["Encrypted backup", "For your keys, with a password only you know."],
      ["Two-factor (TOTP)", "Plus Google sign-in."],
    ],
    privacyNote: "In full honesty: end-to-end encryption covers private chats and private groups only. Public channels, communities, bot chats and anything you send to Wasl AI are not end-to-end encrypted, and the server sees metadata (who messaged whom, and when).",
    privacyLink: "Read the full privacy policy",
    privacyHref: "/en/privacy",
    aiEyebrow: "Wasl AI",
    aiTitle: "Your AI assistant inside the app",
    aiSub: "Ask anything, summarize a long chat only with your consent, and translate any message in one tap. Try the examples:",
    aiPrompts: [
      { q: "Summarize my chat", a: "✦ Only with your consent: “The team agreed to launch Thursday; Sara follows design, Ahmad reviews copy.” — nothing is sent before you agree." },
      { q: "Translate a message", a: "✦ «أراك في الإطلاق غداً» ← “See you at the launch tomorrow” — instant in-chat translation in one tap." },
      { q: "Ask anything", a: "✦ Ask Wasl AI about any topic and get a clear answer without leaving the app." },
    ],
    compareEyebrow: "Comparison",
    compareTitle: "Why Wasl Chat?",
    compareSub: "An honest comparison of advertised features, without exaggeration.",
    compareHead: ["Feature", "Wasl Chat", "WhatsApp", "Telegram", "Signal"],
    compareRows: [
      ["Default E2EE for private chats", "✓", "✓", "Partial*", "✓"],
      ["Communities & public channels", "✓", "✓", "✓", "—"],
      ["Built-in AI assistant", "✓", "Partial†", "Bots", "—"],
      ["Arabic-first by design", "✓", "—", "—", "—"],
      ["No ads", "✓", "✓", "Partial", "✓"],
      ["Completely free", "✓", "✓", "Partial", "✓"],
    ],
    compareNote: "* Telegram: end-to-end encryption for secret chats only. † Meta AI is available in limited regions. Based on advertised features at time of writing; may change.",
    stepsTitle: "Four steps to your first chat",
    steps: [
      ["Download the app", `The ${APK_SIZE} wasl_chat.apk straight from the button here.`],
      ["Open it and allow install", "From unknown sources, since we distribute from our site before Google Play."],
      ["Create your account", "With email or Google."],
      ["Save your backup password", "Then start chatting in total privacy."],
    ],
    faqTitle: "Questions everyone asks",
    faqs: [
      ["Is Wasl Chat free?", "Yes, completely free with no ads and no data selling."],
      ["Is it on iPhone?", "Not yet — Android only for now, iPhone is coming."],
      ["Are calls available?", "Not currently; they are on the roadmap."],
      ["Are my chats safe?", "Private chats and private groups are end-to-end encrypted automatically and we cannot read them. Channels and communities are not end-to-end encrypted."],
      ["Why does Android ask to allow install?", "Because the app is distributed from our site before Google Play."],
      ["What if I forget my backup password?", "It cannot be recovered, and old encrypted messages cannot be read on a new device."],
      ["How do I contact you?", `Email ${CONTACT_EMAIL}.`],
    ],
    ctaTitle: "Ready to start?",
    ctaSub: "Download Wasl Chat now and start your first chat in total privacy.",
  },
} as const;


function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[.4em] text-teal-300/90">
      <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-teal-300 to-transparent" />{children}
    </p>
  );
}

export default function HomePage({ locale }: { locale: Locale }) {
  const t = c[locale];
  const ar = locale === "ar";
  const infoCards = ar
    ? [["الإصدار", APP_VERSION], ["الحجم", APK_SIZE], ["السعر", "مجاني · بلا إعلانات"], ["الهوية", "عربي أولاً · وصل AI"]]
    : [["Version", APP_VERSION], ["Size", APK_SIZE], ["Price", "Free · No ads"], ["Identity", "Arabic-first · Wasl AI"]];
  const compareApps = t.compareHead.slice(1).map((app, ai) => ({
    app,
    rows: t.compareRows.map((row) => ({ feature: row[0], value: row[ai + 1] })),
    score: t.compareRows.filter((row) => row[ai + 1] === "✓").length,
  }));
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Header locale={locale} />
      <main>
        {/* ===== HERO: asymmetric magazine composition ===== */}
        <section className="relative overflow-hidden pb-28 pt-36 sm:pt-40 lg:pt-28">
          <Backdrop />
          <div aria-hidden="true" className="text-outline-faint pointer-events-none absolute -top-10 start-0 select-none text-[38vw] font-black leading-none lg:text-[24rem]">
            {ar ? "وصل" : "WASL"}
          </div>
          <span aria-hidden="true" className="vertical-text absolute end-4 top-40 hidden text-xs font-black tracking-[.5em] text-slate-500 lg:block">
            {ar ? "خصوصية · ذكاء · مجتمع" : "PRIVACY · AI · COMMUNITY"}
          </span>
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:ps-36">
            <p className="anim-rise flex items-center gap-3 text-sm font-bold text-teal-200">
              <span className="relative flex h-2.5 w-2.5"><span className="absolute h-full w-full animate-ping rounded-full bg-teal-300 opacity-60" /><span className="h-2.5 w-2.5 rounded-full bg-teal-300" /></span>
              {t.eyebrow}
            </p>
            <h1 className="anim-rise anim-rise-1 mt-10 font-black leading-[1.02] tracking-tight">
              <span className="block text-[3.6rem] sm:text-8xl lg:text-[7.5rem]">{t.titleA}</span>
              <span className="text-gradient mt-2 block ps-[12%] text-[3.2rem] sm:text-7xl lg:text-[6.5rem]">{t.titleB}</span>
            </h1>
            <div className="mt-12 grid items-start gap-14 lg:grid-cols-12">
              <div className="anim-rise anim-rise-2 lg:col-span-6 lg:pt-10">
                <p className="max-w-xl text-xl leading-10 text-slate-300">{t.intro}</p>
                {/* ticket-style download, not a gradient pill */}
                <a href={APK_DOWNLOAD_URL} className="glass-deep clip-ticket group mt-12 flex max-w-xl items-stretch overflow-hidden transition hover:border-teal-300/50">
                  <span className="flex flex-1 flex-col justify-center px-7 py-5">
                    <span className="text-2xl font-black">{t.download}</span>
                    <span className="mt-1 text-sm font-bold text-slate-400" dir="ltr">wasl_chat.apk · {APP_VERSION} · {APK_SIZE}</span>
                  </span>
                  <span aria-hidden="true" className="perforation my-4" />
                  <span className="acid flex w-24 items-center justify-center text-4xl font-black text-[#0a1f05] transition group-hover:w-28">↓</span>
                </a>
                <a href={WEB_APP_URL} className="mt-9 inline-flex min-h-[52px] items-center gap-3 text-lg font-black text-teal-200">
                  <span className="underline decoration-teal-300/60 decoration-2 underline-offset-8">{t.web}</span>
                  <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full border border-teal-300/40 transition hover:rotate-45">↗</span>
                </a>
                {/* overlapping magazine info cards instead of badges/meta line */}
                <ul className="relative mt-14 flex flex-wrap">
                  {infoCards.map(([k, v], i) => (
                    <li key={k} className={`glass-deep -me-3 rounded-2xl px-5 py-4 shadow-xl shadow-black/50 ${i % 2 ? "translate-y-4 rotate-2" : "-rotate-2"}`} style={{ zIndex: i }}>
                      <span className="block text-[11px] font-black uppercase tracking-[.25em] text-slate-500">{k}</span>
                      <span className="mt-1 block font-black text-slate-100" dir={i < 2 ? "ltr" : undefined}>{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="anim-rise anim-rise-3 relative lg:col-span-6 lg:-mt-24">
                <div className="rotate-[4deg] transition duration-700 hover:rotate-0">
                  <LiveChat name={t.phoneName} status={t.phoneStatus} msgs={[...t.msgs]} typingLabel={t.typing} />
                </div>
                <div aria-hidden="true" className="anim-bob glass-deep absolute -top-4 start-0 rounded-2xl px-4 py-3 text-sm font-black text-teal-200 shadow-2xl" style={{ "--r": "-5deg" } as React.CSSProperties}>
                  🔐 {ar ? "تشفير طرفي" : "End-to-end"}
                </div>
                <div aria-hidden="true" className="anim-bob glass-deep absolute -bottom-5 end-0 rounded-2xl px-4 py-3 text-sm font-black text-violet-200 shadow-2xl" style={{ "--r": "4deg", animationDelay: "-3s" } as React.CSSProperties}>
                  ✦ {ar ? "وصل AI يلخّص بموافقتك" : "Wasl AI, with consent"}
                </div>
              </div>
            </div>
            {/* honest stats, broken grid with giant numerals */}
            <div className="mt-32 grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4">
              {t.stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 110} className={i % 2 ? "translate-y-8" : ""}>
                  <p className="text-outline text-7xl font-black leading-none sm:text-8xl" dir="ltr"><CountUp value={s.v} suffix={s.s} /></p>
                  <p className="mt-4 max-w-[16rem] font-semibold leading-8 text-slate-400">{s.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* marquee */}
        <div className="marquee-wrap relative -rotate-1 overflow-hidden border-y border-white/10 bg-white/[.02] py-5" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((half) => (
              <div key={half} className="flex shrink-0 items-center">
                {t.marquee.map((m) => (
                  <span key={`${half}-${m}`} className="flex items-center gap-8 px-8 text-xl font-black text-slate-400">{m}<span className="text-teal-300">✦</span></span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ===== FEATURES: horizontal snap rail ===== */}
        <section id="features" className="relative scroll-mt-24 py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:ps-36">
            <Reveal>
              <Eyebrow>{t.featuresEyebrow}</Eyebrow>
              <h2 className="mt-6 max-w-3xl text-5xl font-black leading-tight sm:text-6xl">{t.featuresTitle}</h2>
              <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-400">{t.featuresSub}</p>
              <p aria-hidden="true" className="mt-8 text-sm font-black tracking-[.3em] text-slate-600">{ar ? "اسحب ←" : "SWIPE →"}</p>
            </Reveal>
          </div>
          <div className="snap-row no-scrollbar mt-12 flex gap-6 overflow-x-auto px-5 pb-6 pt-4 sm:px-8 lg:ps-36">
            {t.features.map(([icon, title, body], i) => (
              <article key={title} className={`glass-deep relative flex min-h-[24rem] w-[80vw] shrink-0 flex-col rounded-[2rem] p-8 sm:w-[24rem] ${i % 2 ? "translate-y-6 rotate-1" : "-rotate-1"}`}>
                <span aria-hidden="true" className="text-outline-faint absolute end-5 top-3 text-8xl font-black">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-5xl" aria-hidden="true">{icon}</span>
                <h3 className="mt-auto pt-16 text-3xl font-black leading-tight">{title}</h3>
                <p className="mt-4 text-lg leading-9 text-slate-400">{body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ===== SHOWCASE ===== */}
        <section id="showcase" className="relative scroll-mt-24 overflow-hidden py-32">
          <Backdrop />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:ps-36">
            <Reveal>
              <Eyebrow>{t.showcaseEyebrow}</Eyebrow>
              <h2 className="mt-6 text-5xl font-black leading-tight sm:text-6xl">{t.showcaseTitle}</h2>
              <p className="mt-6 text-lg text-slate-400">{t.showcaseSub}</p>
            </Reveal>
            <Reveal delay={120} className="mt-14"><FeatureTabs tabs={[...t.tabs]} label={t.showcaseEyebrow} /></Reveal>
          </div>
        </section>

        {/* ===== PRIVACY: vertical spine + offset rows ===== */}
        <section id="privacy" className="relative scroll-mt-24 py-32">
          <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:ps-36">
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <Eyebrow>{t.privacyEyebrow}</Eyebrow>
                <h2 className="mt-6 text-5xl font-black leading-tight sm:text-6xl">{t.privacyTitle}</h2>
                <p className="mt-7 text-lg leading-9 text-slate-400">{t.privacyNote}</p>
                <a href={t.privacyHref} className="mt-9 inline-flex min-h-[52px] items-center gap-3 font-black text-teal-200">
                  <span className="underline decoration-teal-300/60 decoration-2 underline-offset-8">{t.privacyLink}</span>
                  <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full border border-teal-300/40">↗</span>
                </a>
              </div>
            </Reveal>
            <div className="space-y-6 lg:col-span-7">
              {t.privacy.map(([title, body], i) => (
                <Reveal key={title} delay={i * 90} className={i % 2 ? "sm:ms-16" : "sm:me-16"}>
                  <Glow className="glass card-hover flex gap-6 rounded-[2rem] p-8">
                    <span aria-hidden="true" className="text-outline text-6xl font-black leading-none">{i + 1}</span>
                    <span>
                      <h3 className="text-2xl font-black">{title}</h3>
                      <p className="mt-2 text-lg leading-8 text-slate-400">{body}</p>
                    </span>
                  </Glow>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== AI: diagonal band ===== */}
        <section id="ai" className="clip-slant relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-violet-950/70 via-[#0a1122] to-teal-950/60 py-40">
          <div aria-hidden="true" className="stars absolute inset-0 opacity-50" />
          <div aria-hidden="true" className="text-outline-faint pointer-events-none absolute end-0 top-6 select-none text-[16rem] font-black leading-none">✦</div>
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:ps-36">
            <Reveal>
              <Eyebrow>{t.aiEyebrow}</Eyebrow>
              <h2 className="mt-6 max-w-3xl text-5xl font-black leading-tight sm:text-6xl">{t.aiTitle}</h2>
              <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-300">{t.aiSub}</p>
            </Reveal>
            <Reveal delay={120} className="mt-12 max-w-3xl"><AiDemo prompts={[...t.aiPrompts]} /></Reveal>
          </div>
        </section>

        {/* ===== COMPARE: visual app cards, not a table ===== */}
        <section id="compare" className="relative scroll-mt-24 overflow-hidden py-32">
          <Backdrop />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:ps-36">
            <Reveal>
              <Eyebrow>{t.compareEyebrow}</Eyebrow>
              <h2 className="mt-6 text-5xl font-black leading-tight sm:text-6xl">{t.compareTitle}</h2>
              <p className="mt-6 text-lg text-slate-400">{t.compareSub}</p>
            </Reveal>
          </div>
          <div className="snap-row no-scrollbar relative mt-16 flex items-start gap-6 overflow-x-auto px-5 pb-8 pt-4 sm:px-8 lg:ps-36">
            {compareApps.map((a, ai) => (
              <article key={a.app} className={`w-[82vw] shrink-0 rounded-[2rem] p-8 sm:w-[22rem] ${ai === 0 ? "glass-deep -rotate-1 border-teal-300/40 shadow-2xl shadow-teal-500/10 lg:-translate-y-6" : "glass rotate-1 opacity-90"}`}>
                <div className="flex items-center justify-between">
                  <h3 className={`flex items-center gap-3 text-2xl font-black ${ai === 0 ? "text-teal-200" : "text-slate-300"}`}>
                    {ai === 0 ? <Logo size={34} /> : null}{a.app}
                  </h3>
                  <span className="text-outline text-5xl font-black" dir="ltr">{a.score}/{t.compareRows.length}</span>
                </div>
                <div aria-hidden="true" className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className={`h-full rounded-full ${ai === 0 ? "acid" : "bg-slate-500"}`} style={{ width: `${(a.score / t.compareRows.length) * 100}%` }} />
                </div>
                <ul className="mt-7 space-y-4">
                  {a.rows.map((r) => (
                    <li key={r.feature} className="flex items-start justify-between gap-4 border-b border-white/[.06] pb-3">
                      <span className="font-semibold leading-7 text-slate-300">{r.feature}</span>
                      <span className={`shrink-0 font-black ${r.value === "✓" ? "text-teal-300" : "text-slate-500"}`}>{r.value}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="relative mx-auto max-w-4xl px-5 text-sm leading-7 text-slate-500 sm:px-8 lg:ps-36">{t.compareNote}</p>
        </section>

        {/* ===== STEPS: staircase ===== */}
        <section className="relative py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:ps-36">
            <Reveal><h2 className="max-w-2xl text-5xl font-black leading-tight sm:text-6xl">{t.stepsTitle}</h2></Reveal>
            <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.steps.map(([title, body], i) => (
                <Reveal as="li" key={title} delay={i * 110} className={["", "lg:translate-y-10", "lg:translate-y-20", "lg:translate-y-32"][i]}>
                  <div className="glass-deep relative h-full rounded-[2rem] p-8">
                    <span aria-hidden="true" className="text-outline block text-8xl font-black leading-none">{i + 1}</span>
                    <h3 className="mt-6 text-2xl font-black">{title}</h3>
                    <p className="mt-3 leading-8 text-slate-400">{body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== FAQ: alternating offsets ===== */}
        <section id="faq" className="relative scroll-mt-24 py-32 lg:pt-56">
          <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:ps-36">
            <Reveal><h2 className="text-5xl font-black leading-tight sm:text-6xl">{t.faqTitle}</h2></Reveal>
            <div className="mt-16 space-y-5">
              {t.faqs.map(([q, a], i) => (
                <Reveal key={q} delay={i * 50} className={i % 2 ? "sm:ms-20" : "sm:me-20"}>
                  <details className="glass rounded-[1.6rem] px-7 transition hover:border-teal-300/40">
                    <summary className="flex min-h-[72px] items-center justify-between gap-4 py-3 text-lg font-black">
                      <span className="flex items-baseline gap-4"><span aria-hidden="true" className="text-outline text-2xl font-black">{String(i + 1).padStart(2, "0")}</span>{q}</span>
                      <span className="faq-chevron flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-teal-300/40 text-teal-300" aria-hidden="true">▾</span>
                    </summary>
                    <p className="pb-7 ps-12 leading-9 text-slate-300">{a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== GIANT CTA ===== */}
        <section className="relative overflow-hidden py-40">
          <Backdrop />
          <div aria-hidden="true" className="text-outline-faint pointer-events-none absolute inset-x-0 top-4 select-none text-center text-[30vw] font-black leading-none lg:text-[20rem]">
            {ar ? "وصل" : "WASL"}
          </div>
          <Reveal className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
            <div className="flex justify-center"><span className="-rotate-6"><Logo size={92} /></span></div>
            <h2 className="mt-10 text-6xl font-black leading-tight sm:text-7xl">{t.ctaTitle}</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-9 text-slate-300">{t.ctaSub}</p>
            <a href={APK_DOWNLOAD_URL} className="glass-deep clip-ticket group mx-auto mt-12 flex max-w-md items-stretch overflow-hidden text-start transition hover:border-teal-300/50">
              <span className="flex flex-1 flex-col justify-center px-7 py-5">
                <span className="text-2xl font-black">{t.download}</span>
                <span className="mt-1 text-sm font-bold text-slate-400" dir="ltr">{APP_VERSION} · {APK_SIZE}</span>
              </span>
              <span aria-hidden="true" className="perforation my-4" />
              <span className="acid flex w-24 items-center justify-center text-4xl font-black text-[#0a1f05]">↓</span>
            </a>
          </Reveal>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
