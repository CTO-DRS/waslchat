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

function SectionHead({ eyebrow, title, sub, center = false }: { eyebrow: string; title: string; sub?: string; center?: boolean }) {
  return (
    <Reveal className={center ? "text-center" : ""}>
      <p className="text-sm font-black uppercase tracking-[.25em] text-teal-300">✦ {eyebrow}</p>
      <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">{title}</h2>
      {sub ? <p className={`mt-5 max-w-2xl text-lg leading-9 text-slate-400 ${center ? "mx-auto" : ""}`}>{sub}</p> : null}
    </Reveal>
  );
}

export default function HomePage({ locale }: { locale: Locale }) {
  const t = c[locale];
  return (
    <div className="relative min-h-screen">
      <Header locale={locale} />
      <main>
        {/* ---------- HERO ---------- */}
        <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
          <Backdrop />
          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.12fr_.88fr]">
            <div>
              <p className="anim-rise glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-bold text-teal-200">
                <span className="relative flex h-2.5 w-2.5"><span className="absolute h-full w-full animate-ping rounded-full bg-teal-300 opacity-70" /><span className="h-2.5 w-2.5 rounded-full bg-teal-300" /></span>
                {t.eyebrow}
              </p>
              <h1 className="anim-rise anim-rise-1 mt-8 text-[3.4rem] font-black leading-[1.08] tracking-tight sm:text-7xl lg:text-[5.2rem]">
                {t.titleA}<br /><span className="text-gradient">{t.titleB}</span>
              </h1>
              <p className="anim-rise anim-rise-2 mt-7 max-w-2xl text-lg leading-9 text-slate-300 sm:text-xl sm:leading-10">{t.intro}</p>
              <div className="anim-rise anim-rise-3 mt-10 flex flex-wrap items-center gap-4">
                <a href={APK_DOWNLOAD_URL} className="btn-beam anim-pulse-ring flex min-h-[64px] items-center rounded-full bg-gradient-to-l from-teal-300 via-sky-400 to-violet-400 px-9 text-lg font-black text-[#04211c] transition hover:scale-[1.04] hover:brightness-110">
                  ⬇ {t.download}
                </a>
                <a href={WEB_APP_URL} className="glass flex min-h-[64px] items-center rounded-full px-8 text-lg font-bold text-white transition hover:border-teal-300/60 hover:text-teal-100">{t.web}</a>
              </div>
              <p className="anim-rise anim-rise-4 mt-5 text-sm font-semibold text-slate-400">{t.meta}</p>
              <ul className="anim-rise anim-rise-4 mt-8 flex flex-wrap gap-2.5">
                {t.badges.map((b) => (
                  <li key={b} className="glass flex min-h-[42px] items-center rounded-full px-4 text-sm font-bold text-slate-200 transition hover:border-teal-300/50 hover:text-teal-100">✓ {b}</li>
                ))}
              </ul>
            </div>
            <div className="anim-rise anim-rise-2">
              <LiveChat name={t.phoneName} status={t.phoneStatus} msgs={[...t.msgs]} typingLabel={t.typing} />
            </div>
          </div>
          {/* honest stats */}
          <div className="relative mx-auto mt-24 grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4">
            {t.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 110}>
                <Glow className="glass card-hover h-full rounded-[1.8rem] p-7 text-center">
                  <p className="text-gradient text-5xl font-black" dir="ltr"><CountUp value={s.v} suffix={s.s} /></p>
                  <p className="mt-3 font-semibold leading-7 text-slate-300">{s.label}</p>
                </Glow>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- MARQUEE ---------- */}
        <div className="marquee-wrap relative overflow-hidden border-y border-white/10 bg-white/[.025] py-5" aria-hidden="true">
          <div className="marquee-track gap-0">
            {[0, 1].map((half) => (
              <div key={half} className="flex shrink-0 items-center">
                {t.marquee.map((m) => (
                  <span key={`${half}-${m}`} className="flex items-center gap-6 px-6 text-lg font-black text-slate-300">
                    {m} <span className="text-gradient">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ---------- FEATURES BENTO ---------- */}
        <section id="features" className="relative scroll-mt-24 py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead eyebrow={t.featuresEyebrow} title={t.featuresTitle} sub={t.featuresSub} />
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.features.map(([icon, title, body, wide], i) => (
                <Reveal key={title} delay={(i % 4) * 100} className={wide ? "sm:col-span-2 lg:row-span-2" : ""}>
                  <Glow className={`glass card-hover flex h-full flex-col rounded-[1.9rem] ${wide ? "justify-center p-10" : "p-7"}`}>
                    <span className={`flex items-center justify-center rounded-3xl bg-gradient-to-br from-teal-400/25 to-violet-500/25 ${wide ? "h-20 w-20 text-5xl" : "h-14 w-14 text-3xl"}`} aria-hidden="true">{icon}</span>
                    <h3 className={`mt-5 font-black ${wide ? "text-3xl" : "text-xl"}`}>{title}</h3>
                    <p className={`mt-2.5 leading-8 text-slate-400 ${wide ? "text-lg" : ""}`}>{body}</p>
                  </Glow>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- SHOWCASE ---------- */}
        <section id="showcase" className="relative scroll-mt-24 overflow-hidden py-28">
          <Backdrop />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead eyebrow={t.showcaseEyebrow} title={t.showcaseTitle} sub={t.showcaseSub} />
            <Reveal delay={120} className="mt-12">
              <FeatureTabs tabs={[...t.tabs]} label={t.showcaseEyebrow} />
            </Reveal>
          </div>
        </section>

        {/* ---------- PRIVACY ---------- */}
        <section id="privacy" className="relative scroll-mt-24 py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
            <Reveal>
              <p className="text-sm font-black uppercase tracking-[.25em] text-teal-300">🛡️ {t.privacyEyebrow}</p>
              <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">{t.privacyTitle}</h2>
              <p className="mt-6 text-lg leading-9 text-slate-400">{t.privacyNote}</p>
              <a href={t.privacyHref} className="glass mt-9 inline-flex min-h-[58px] items-center rounded-full px-8 font-black text-teal-200 transition hover:border-teal-300/60 hover:text-teal-100">{t.privacyLink} ←</a>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2">
              {t.privacy.map(([title, body], i) => (
                <Reveal key={title} delay={i * 110}>
                  <Glow className="glass card-hover h-full rounded-[1.9rem] p-7">
                    <span className="text-4xl" aria-hidden="true">🛡️</span>
                    <h3 className="mt-4 text-lg font-black">{title}</h3>
                    <p className="mt-2 leading-7 text-slate-400">{body}</p>
                  </Glow>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- AI ---------- */}
        <section id="ai" className="relative scroll-mt-24 py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <div className="glass-deep relative overflow-hidden rounded-[2.6rem] p-8 sm:p-14">
                <div aria-hidden="true" className="anim-drift absolute -top-28 end-0 h-80 w-80 rounded-full bg-violet-500/25 blur-[95px]" />
                <div aria-hidden="true" className="stars absolute inset-0 opacity-60" />
                <div className="relative">
                  <p className="text-sm font-black uppercase tracking-[.25em] text-violet-300">✦ {t.aiEyebrow}</p>
                  <h2 className="mt-4 text-4xl font-black sm:text-5xl lg:text-6xl">{t.aiTitle}</h2>
                  <p className="mt-5 max-w-3xl text-lg leading-9 text-slate-300">{t.aiSub}</p>
                  <div className="mt-10">
                    <AiDemo prompts={[...t.aiPrompts]} />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- COMPARE ---------- */}
        <section id="compare" className="relative scroll-mt-24 overflow-hidden py-28">
          <Backdrop />
          <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
            <SectionHead eyebrow={t.compareEyebrow} title={t.compareTitle} sub={t.compareSub} center />
            <Reveal delay={120} className="mt-14">
              <div className="glass-deep overflow-x-auto rounded-[2rem] p-2 sm:p-4">
                <table className="w-full min-w-[560px] border-collapse text-center">
                  <thead>
                    <tr>
                      {t.compareHead.map((h, i) => (
                        <th key={h} scope="col" className={`px-4 py-5 text-base font-black sm:text-lg ${i === 0 ? "text-start" : ""} ${i === 1 ? "rounded-t-3xl bg-gradient-to-b from-teal-400/25 to-teal-400/5 text-teal-200" : "text-slate-300"}`}>
                          {i === 1 ? <span className="flex items-center justify-center gap-2"><Logo size={26} />{h}</span> : h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.compareRows.map((row) => (
                      <tr key={row[0]} className="border-t border-white/[.07] transition hover:bg-white/[.03]">
                        {row.map((cell, i) => (
                          <td key={i} className={`px-4 py-4 font-bold ${i === 0 ? "text-start text-slate-200" : ""} ${i === 1 ? "bg-teal-400/[.06] text-teal-300" : "text-slate-400"}`}>
                            {cell === "✓" ? <span className="text-xl" aria-label="✓">✓</span> : cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-5 text-center text-sm leading-7 text-slate-500">{t.compareNote}</p>
            </Reveal>
          </div>
        </section>

        {/* ---------- STEPS ---------- */}
        <section className="relative py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal><h2 className="text-4xl font-black sm:text-5xl lg:text-6xl">{t.stepsTitle}</h2></Reveal>
            <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="relative scroll-mt-24 py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <Reveal><h2 className="text-center text-4xl font-black sm:text-5xl lg:text-6xl">{t.faqTitle}</h2></Reveal>
            <div className="mt-14 space-y-4">
              {t.faqs.map(([q, a], i) => (
                <Reveal key={q} delay={i * 60}>
                  <details className="glass rounded-3xl px-6 transition hover:border-teal-300/40">
                    <summary className="flex min-h-[68px] items-center justify-between gap-4 py-3 text-lg font-black">
                      {q}<span className="faq-chevron flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-400/15 text-teal-300" aria-hidden="true">▾</span>
                    </summary>
                    <p className="pb-6 leading-8 text-slate-300">{a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- GIANT CTA ---------- */}
        <section className="relative overflow-hidden py-36 text-center">
          <Backdrop />
          <div aria-hidden="true" className="ring-conic anim-spin-slow absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50" />
          <Reveal className="relative mx-auto max-w-3xl px-4 sm:px-6">
            <div className="flex justify-center"><Logo size={96} /></div>
            <h2 className="mt-9 text-6xl font-black leading-tight sm:text-7xl">{t.ctaTitle}</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-9 text-slate-300">{t.ctaSub}</p>
            <a href={APK_DOWNLOAD_URL} className="btn-beam anim-pulse-ring mt-11 inline-flex min-h-[70px] items-center rounded-full bg-gradient-to-l from-teal-300 via-sky-400 to-violet-400 px-12 text-xl font-black text-[#04211c] transition hover:scale-[1.04] hover:brightness-110">
              ⬇ {t.download}
            </a>
            <p className="mt-6 text-sm font-semibold text-slate-400">{t.meta}</p>
          </Reveal>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
