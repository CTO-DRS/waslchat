import { APK_DOWNLOAD_URL, APP_VERSION, CONTACT_EMAIL, WEB_APP_URL } from "@/lib/site";
import { Backdrop, Footer, Header, type Locale } from "./SiteChrome";

const c = {
  ar: {
    eyebrow: "تطبيق مراسلة عربي مجاني · بلا إعلانات",
    titleA: "تواصل بلا حدود،",
    titleB: "بخصوصية تامة",
    intro: "محادثات خاصة مشفّرة من طرف لطرف، مجموعات ومجتمعات وقنوات، ومساعد ذكي يفهمك — في تطبيق عربي أولاً بتصميم من المستقبل.",
    download: "حمّل لأندرويد",
    web: "أو استخدم نسخة الويب ←",
    meta: `الإصدار ${APP_VERSION} · أندرويد · مجاني · آيفون قريباً`,
    badges: ["تشفير طرفي", "مجاني 100%", "بدون إعلانات", "عربي أولاً"],
    phoneName: "سارة",
    phoneStatus: "متصلة الآن · مشفّرة",
    msgs: [
      ["them", "وصلت الرسائل مشفّرة؟ 🔐"],
      ["me", "من طرف لطرف، ومفتاحي على جهازي فقط."],
      ["them", "والمجتمع والقناة جاهزان للإطلاق 🚀"],
      ["me", "كل شيء في وصل واحد."],
    ],
    aiChip: "وصل AI: لخّص لي المحادثة",
    featuresEyebrow: "المميزات",
    featuresTitle: "كل ما تحتاجه في تطبيق مراسلة واحد",
    featuresSub: "من المحادثة الخاصة إلى المجتمع الكامل، دون التضحية بالخصوصية أو السرعة.",
    features: [
      ["🔐", "محادثات خاصة مشفّرة", "الرسائل الفردية والمجموعات الخاصة مشفّرة من طرف لطرف تلقائياً، ومفتاحك لا يغادر جهازك."],
      ["👥", "مجموعات بإدارة كاملة", "مشرفون، إضافة وإزالة أعضاء، وتغيير مفاتيح التشفير تلقائياً عند خروج أحد."],
      ["🌐", "مجتمعات وقنوات", "مجتمعات بغرف متعددة، وقنوات عامة للإعلانات والمتابعين."],
      ["🖼️", "صور وفيديو وملفات", "أرسل الصور والفيديو والملفات حتى 24 ميغابايت، والرسائل الصوتية."],
      ["✏️", "تفاعل ورد وتعديل", "ردود على رسائل بعينها، تفاعلات بالإيموجي، تعديل خلال 48 ساعة، وحذف للجميع."],
      ["⏳", "رسائل مختفية", "تختفي بعد يوم أو أسبوع أو 90 يوماً."],
      ["💬", "مؤشرات حية", "يكتب الآن، متصل، ومقروء — لحظة بلحظة."],
      ["📌", "تنظيم المحادثات", "تثبيت حتى 5 محادثات، كتم، أرشفة، بحث، رسائل مميّزة بنجمة، وإعادة توجيه."],
    ],
    privacyEyebrow: "الخصوصية والأمان",
    privacyTitle: "خصوصيتك أولاً، بلا مساومة",
    privacy: [
      ["تشفير من طرف لطرف", "X25519 وAES-256-GCM للمحادثات الخاصة والمجموعات الخاصة."],
      ["رمز أمان من 60 رقماً", "للتحقق من هوية الطرف الآخر أو عبر رمز QR."],
      ["نسخة احتياطية مشفّرة", "لمفاتيحك، بكلمة سر تعرفها أنت فقط."],
      ["تحقق بخطوتين (TOTP)", "وتسجيل دخول بحساب Google."],
    ],
    privacyNote: "التشفير من طرف لطرف يشمل المحادثات الخاصة والمجموعات الخاصة فقط. القنوات العامة والمجتمعات ومحادثات البوتات وما ترسله إلى Wasl AI غير مشفّرة من طرف لطرف، ويرى الخادم البيانات الوصفية (من راسل من ومتى).",
    privacyLink: "اقرأ سياسة الخصوصية كاملة",
    privacyHref: "/privacy",
    aiEyebrow: "وصل AI",
    aiTitle: "مساعدك الذكي داخل التطبيق",
    aiSub: "اسأله أي شيء، لخّص محادثة طويلة بموافقتك فقط، وترجم أي رسالة بلمسة واحدة. التلخيص يرسل نص المحادثة لخدمة الذكاء الاصطناعي بعد موافقتك.",
    aiCards: [["💡", "اسأله أي شيء"], ["🧾", "تلخيص بموافقتك"], ["🌍", "ترجمة فورية"]],
    stepsTitle: "أربع خطوات وتبدأ المحادثة",
    steps: [
      ["حمّل التطبيق", "من زر التحميل هنا مباشرة."],
      ["افتح الملف واسمح بالتثبيت", "من مصادر غير معروفة، لأن التوزيع من موقعنا قبل Google Play."],
      ["سجّل حسابك", "ببريدك أو بحساب Google."],
      ["احفظ كلمة سر النسخة الاحتياطية", "ثم ابدأ المحادثة."],
    ],
    faqTitle: "أسئلة يطرحها الجميع",
    faqs: [
      ["هل وصل شات مجاني؟", "نعم، مجاني بالكامل وبدون إعلانات."],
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
    eyebrow: "Free Arabic-first messaging · No ads",
    titleA: "Connect without limits,",
    titleB: "with total privacy",
    intro: "End-to-end encrypted private chats, groups, communities and channels, and an AI assistant that understands you — Arabic-first, designed for the future.",
    download: "Download for Android",
    web: "Or use the web version →",
    meta: `Version ${APP_VERSION} · Android · Free · iPhone soon`,
    badges: ["End-to-end encrypted", "100% free", "No ads", "Arabic-first"],
    phoneName: "Sara",
    phoneStatus: "Online · Encrypted",
    msgs: [
      ["them", "Are messages encrypted? 🔐"],
      ["me", "End to end — my key never leaves my device."],
      ["them", "Community and channel are ready 🚀"],
      ["me", "Everything in one Wasl."],
    ],
    aiChip: "Wasl AI: summarize this chat",
    featuresEyebrow: "Features",
    featuresTitle: "Everything you need in one messaging app",
    featuresSub: "From a private chat to a full community, without giving up privacy or speed.",
    features: [
      ["🔐", "Encrypted private chats", "One-to-one chats and private groups are end-to-end encrypted automatically; your key never leaves your device."],
      ["👥", "Fully managed groups", "Admins, member controls, and automatic key rotation when someone leaves."],
      ["🌐", "Communities & channels", "Multi-room communities and public channels for announcements and followers."],
      ["🖼️", "Photos, video & files", "Send photos, video and files up to 24 MB, plus voice notes."],
      ["✏️", "React, reply, edit", "Replies to specific messages, emoji reactions, 48-hour editing, delete for everyone."],
      ["⏳", "Disappearing messages", "Gone after a day, a week, or 90 days."],
      ["💬", "Live indicators", "Typing, online, and read — moment by moment."],
      ["📌", "Organized chats", "Pin up to 5 chats, mute, archive, search, star, and forward."],
    ],
    privacyEyebrow: "Privacy & security",
    privacyTitle: "Your privacy first, no compromises",
    privacy: [
      ["End-to-end encryption", "X25519 and AES-256-GCM for private chats and private groups."],
      ["60-digit safety number", "Verify the other side, or scan a QR code."],
      ["Encrypted backup", "For your keys, with a password only you know."],
      ["Two-factor (TOTP)", "Plus Google sign-in."],
    ],
    privacyNote: "End-to-end encryption covers private chats and private groups only. Public channels, communities, bot chats and anything you send to Wasl AI are not end-to-end encrypted, and the server sees metadata (who messaged whom, and when).",
    privacyLink: "Read the full privacy policy",
    privacyHref: "/en/privacy",
    aiEyebrow: "Wasl AI",
    aiTitle: "Your AI assistant inside the app",
    aiSub: "Ask anything, summarize a long chat only with your consent, and translate any message in one tap. Summaries send chat text to the AI service only after you agree.",
    aiCards: [["💡", "Ask anything"], ["🧾", "Summaries with consent"], ["🌍", "Instant translation"]],
    stepsTitle: "Four steps to your first chat",
    steps: [
      ["Download the app", "Straight from the button here."],
      ["Open it and allow install", "From unknown sources, since we distribute from our site before Google Play."],
      ["Create your account", "With email or Google."],
      ["Save your backup password", "Then start chatting."],
    ],
    faqTitle: "Questions everyone asks",
    faqs: [
      ["Is Wasl Chat free?", "Yes, completely free with no ads."],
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

function Phone({ t }: { t: (typeof c)[Locale] }) {
  return (
    <div className="anim-floaty relative mx-auto w-full max-w-[340px]" aria-hidden="true">
      <div className="absolute -inset-8 rounded-[3.5rem] bg-gradient-to-br from-teal-400/30 via-sky-500/20 to-violet-500/30 blur-2xl" />
      <div className="glass relative rounded-[2.6rem] p-3 shadow-2xl shadow-black/60">
        <div className="overflow-hidden rounded-[2.1rem] bg-[#07111f]">
          <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-teal-300 to-sky-500 text-lg font-black text-[#04211c]">{t.phoneName[0]}</span>
            <span>
              <span className="block font-black">{t.phoneName}</span>
              <span className="flex items-center gap-1.5 text-xs text-teal-300"><span className="h-2 w-2 rounded-full bg-teal-300" />{t.phoneStatus}</span>
            </span>
            <span className="ms-auto text-xl text-slate-400">⋮</span>
          </div>
          <div className="space-y-3 px-4 py-5">
            {t.msgs.map(([who, text], i) => (
              <div key={i} className={who === "me" ? "flex justify-end" : "flex justify-start"}>
                <p className={who === "me"
                  ? "max-w-[82%] rounded-3xl rounded-ee-md bg-gradient-to-l from-teal-400 to-sky-500 px-4 py-3 text-sm font-semibold leading-6 text-[#04211c]"
                  : "max-w-[82%] rounded-3xl rounded-es-md bg-white/10 px-4 py-3 text-sm leading-6 text-slate-100"}>
                  {text}
                </p>
              </div>
            ))}
            <div className="flex justify-start">
              <p className="flex items-center gap-1.5 rounded-3xl rounded-es-md bg-white/10 px-4 py-3">
                <span className="typing-dot h-2 w-2 rounded-full bg-teal-300" /><span className="typing-dot h-2 w-2 rounded-full bg-teal-300" /><span className="typing-dot h-2 w-2 rounded-full bg-teal-300" />
              </p>
            </div>
            <p className="glass rounded-2xl px-4 py-3 text-center text-sm font-bold text-teal-200">✦ {t.aiChip}</p>
          </div>
          <div className="flex items-center gap-2 border-t border-white/10 px-4 py-3">
            <span className="flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm text-slate-400">…</span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-400 text-lg font-black text-[#04211c]">➤</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage({ locale }: { locale: Locale }) {
  const t = c[locale];
  return (
    <div className="relative min-h-screen">
      <Header locale={locale} />
      <main>
        <section className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
          <Backdrop />
          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <p className="anim-rise glass inline-flex min-h-[40px] items-center rounded-full px-4 text-sm font-bold text-teal-200">✦ {t.eyebrow}</p>
              <h1 className="anim-rise anim-rise-1 mt-7 text-5xl font-black leading-[1.12] tracking-tight sm:text-7xl">
                {t.titleA}<br /><span className="text-gradient">{t.titleB}</span>
              </h1>
              <p className="anim-rise anim-rise-2 mt-7 max-w-2xl text-lg leading-9 text-slate-300 sm:text-xl sm:leading-10">{t.intro}</p>
              <div className="anim-rise anim-rise-3 mt-10 flex flex-wrap items-center gap-4">
                <a href={APK_DOWNLOAD_URL} className="anim-pulse-ring flex min-h-[60px] items-center rounded-full bg-gradient-to-l from-teal-300 via-sky-400 to-violet-400 px-8 text-lg font-black text-[#04211c] transition hover:scale-[1.03] hover:brightness-110">
                  ⬇ {t.download}
                </a>
                <a href={WEB_APP_URL} className="glass flex min-h-[60px] items-center rounded-full px-7 text-lg font-bold text-white transition hover:border-teal-300/60">{t.web}</a>
              </div>
              <p className="mt-5 text-sm font-semibold text-slate-400">{t.meta}</p>
              <ul className="mt-8 flex flex-wrap gap-2.5">
                {t.badges.map((b) => (
                  <li key={b} className="glass flex min-h-[40px] items-center rounded-full px-4 text-sm font-bold text-slate-200">✓ {b}</li>
                ))}
              </ul>
            </div>
            <Phone t={t} />
          </div>
        </section>

        <section id="features" className="relative scroll-mt-24 py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-sm font-black uppercase tracking-widest text-teal-300">{t.featuresEyebrow}</p>
            <h2 className="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">{t.featuresTitle}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-400">{t.featuresSub}</p>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.features.map(([icon, title, body]) => (
                <article key={title} className="glass card-hover rounded-[1.8rem] p-7">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400/25 to-violet-500/25 text-3xl" aria-hidden="true">{icon}</span>
                  <h3 className="mt-5 text-xl font-black">{title}</h3>
                  <p className="mt-2.5 leading-7 text-slate-400">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="privacy" className="relative scroll-mt-24 overflow-hidden py-24">
          <Backdrop />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <p className="text-sm font-black uppercase tracking-widest text-teal-300">{t.privacyEyebrow}</p>
              <h2 className="mt-3 text-4xl font-black leading-tight sm:text-5xl">{t.privacyTitle}</h2>
              <p className="mt-6 leading-8 text-slate-400">{t.privacyNote}</p>
              <a href={t.privacyHref} className="glass mt-8 inline-flex min-h-[56px] items-center rounded-full px-7 font-black text-teal-200 transition hover:border-teal-300/60">{t.privacyLink} ←</a>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {t.privacy.map(([title, body]) => (
                <article key={title} className="glass card-hover rounded-[1.8rem] p-7">
                  <span className="text-3xl" aria-hidden="true">🛡️</span>
                  <h3 className="mt-4 text-lg font-black">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-400">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="ai" className="relative scroll-mt-24 py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="glass relative overflow-hidden rounded-[2.5rem] p-8 sm:p-14">
              <div aria-hidden="true" className="anim-drift absolute -top-24 end-0 h-72 w-72 rounded-full bg-violet-500/25 blur-[90px]" />
              <div className="relative">
                <p className="text-sm font-black uppercase tracking-widest text-violet-300">✦ {t.aiEyebrow}</p>
                <h2 className="mt-3 text-4xl font-black sm:text-5xl">{t.aiTitle}</h2>
                <p className="mt-5 max-w-3xl text-lg leading-9 text-slate-300">{t.aiSub}</p>
                <div className="mt-10 grid gap-5 sm:grid-cols-3">
                  {t.aiCards.map(([icon, label]) => (
                    <p key={label} className="glass card-hover flex min-h-[88px] items-center gap-4 rounded-3xl px-6 text-lg font-black">
                      <span className="text-3xl" aria-hidden="true">{icon}</span>{label}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="text-4xl font-black sm:text-5xl">{t.stepsTitle}</h2>
            <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.steps.map(([title, body], i) => (
                <li key={title} className="glass card-hover relative rounded-[1.8rem] p-7 pt-10">
                  <span className="text-gradient absolute -top-5 start-6 text-6xl font-black" aria-hidden="true">{i + 1}</span>
                  <h3 className="mt-4 text-xl font-black">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-400">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="relative scroll-mt-24 py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="text-center text-4xl font-black sm:text-5xl">{t.faqTitle}</h2>
            <div className="mt-12 space-y-4">
              {t.faqs.map(([q, a]) => (
                <details key={q} className="glass rounded-3xl px-6">
                  <summary className="flex min-h-[64px] items-center justify-between gap-4 py-3 text-lg font-black">
                    {q}<span className="faq-chevron text-teal-300" aria-hidden="true">▾</span>
                  </summary>
                  <p className="pb-6 leading-8 text-slate-300">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden py-28 text-center">
          <Backdrop />
          <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-5xl font-black sm:text-6xl">{t.ctaTitle}</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">{t.ctaSub}</p>
            <a href={APK_DOWNLOAD_URL} className="anim-pulse-ring mt-10 inline-flex min-h-[64px] items-center rounded-full bg-gradient-to-l from-teal-300 via-sky-400 to-violet-400 px-10 text-xl font-black text-[#04211c] transition hover:scale-[1.03] hover:brightness-110">
              ⬇ {t.download}
            </a>
            <p className="mt-5 text-sm font-semibold text-slate-400">{t.meta}</p>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
