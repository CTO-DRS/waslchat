import {
  APP_VERSION,
  APK_DOWNLOAD_URL,
  CONTACT_EMAIL,
  PRIVACY_URL,
  WEB_APP_URL,
} from "@/lib/site";

type Locale = "ar" | "en";

const content = {
  ar: {
    brand: "وصل شات",
    nav: ["المميزات", "الخصوصية", "وصل AI", "الأسئلة الشائعة"],
    download: "حمّل لأندرويد",
    eyebrow: "تطبيق مراسلة عربي مجاني",
    title: "تواصل بلا حدود، بخصوصية تامة",
    intro:
      "وصل شات تطبيق مراسلة عربي مجاني: محادثات خاصة مشفّرة، مجموعات، مجتمعات وقنوات، ومساعد ذكي، بتصميم من المستقبل.",
    featuresTitle: "كل ما تحتاجه في تطبيق مراسلة واحد.",
    features: [
      ["محادثات خاصة مشفّرة", "الرسائل الفردية والمجموعات الخاصة مشفّرة من طرف لطرف تلقائياً، ومفتاحك لا يغادر جهازك."],
      ["مجموعات بإدارة كاملة", "مشرفون، إضافة وإزالة أعضاء، وتغيير مفاتيح التشفير تلقائياً عند خروج أحد."],
      ["مجتمعات وقنوات", "مجتمعات بغرف متعددة، وقنوات عامة للإعلانات والمتابعين."],
      ["صور وفيديو وملفات", "أرسل الصور والفيديو والملفات حتى 24 ميغابايت، والرسائل الصوتية."],
      ["تفاعل ورد وتعديل", "ردود على رسائل بعينها، تفاعلات بالإيموجي، تعديل خلال 48 ساعة، وحذف للجميع."],
      ["رسائل مختفية", "تختفي بعد يوم أو أسبوع أو 90 يوماً."],
      ["مؤشرات حية", "يكتب الآن، متصل، ومقروء."],
      ["تنظيم المحادثات", "تثبيت حتى 5 محادثات، كتم، أرشفة، بحث، رسائل مميّزة بنجمة، وإعادة توجيه."],
    ],
    privacyTitle: "خصوصيتك أولاً",
    privacy: [
      ["تشفير من طرف لطرف", "X25519 وAES-256-GCM للمحادثات الخاصة."],
      ["رمز أمان من 60 رقماً", "للتحقق من هوية الطرف الآخر."],
      ["نسخة احتياطية مشفّرة", "لمفاتيحك، بكلمة سر تعرفها أنت فقط."],
      ["تحقق بخطوتين (TOTP)", "وتسجيل دخول بحساب Google."],
    ],
    privacyNote:
      "التشفير من طرف لطرف يشمل المحادثات الخاصة والمجموعات الخاصة فقط. القنوات العامة والمجتمعات ومحادثات البوتات وما ترسله إلى Wasl AI غير مشفّرة من طرف لطرف، ويرى الخادم البيانات الوصفية (من راسل من ومتى).",
    privacyLink: "اقرأ سياسة الخصوصية",
    aiTitle: "وصل AI، مساعدك داخل التطبيق",
    ai: ["اسأله أي شيء", "لخّص محادثة طويلة بموافقتك فقط", "ترجم أي رسالة بلمسة واحدة"],
    stepsTitle: "أربع خطوات وتبدأ المحادثة.",
    steps: [
      "حمّل التطبيق من الزر",
      "افتح الملف واسمح بالتثبيت من مصادر غير معروفة",
      "سجّل ببريدك أو بحساب Google",
      "احفظ كلمة سر النسخة الاحتياطية ثم ابدأ المحادثة",
    ],
    faqTitle: "أسئلة يطرحها الجميع.",
    faq: [
      ["هل وصل شات مجاني؟", "نعم، مجاني بالكامل وبدون إعلانات."],
      ["هل يوجد على آيفون؟", "ليس بعد، النسخة الحالية لأندرويد فقط وآيفون قادم."],
      ["هل المكالمات متوفرة؟", "ليست متوفرة حالياً وهي ضمن الخطط القادمة."],
      ["هل محادثاتي آمنة؟", "المحادثات الخاصة والمجموعات الخاصة مشفّرة من طرف لطرف تلقائياً، ولا نستطيع قراءة محتواها. القنوات والمجتمعات غير مشفّرة من طرف لطرف."],
      ["لماذا يطلب أندرويد السماح بالتثبيت؟", "لأن التطبيق يُوزّع من موقعنا مباشرة قبل نشره على Google Play."],
      ["ماذا لو نسيت كلمة سر النسخة الاحتياطية؟", "لا يمكن استرجاعها، ولن تتمكن من قراءة الرسائل المشفّرة القديمة على جهاز جديد."],
    ],
    versionLine: `الإصدار ${APP_VERSION} · أندرويد · مجاني · آيفون قريباً`,
    webApp: "أو استخدم نسخة الويب",
    ready: "جاهز تبدأ؟",
    otherLang: "English",
    otherHref: "/en",
  },
  en: {
    brand: "Wasl Chat",
    nav: ["Features", "Privacy", "Wasl AI", "FAQ"],
    download: "Download for Android",
    eyebrow: "Free Arabic messaging app",
    title: "Connect without limits, in complete privacy",
    intro:
      "Wasl Chat is a free Arabic messaging app: encrypted private chats, groups, communities and channels, and a smart assistant, in a design from the future.",
    featuresTitle: "Everything you need in one messaging app.",
    features: [
      ["Encrypted private chats", "Direct messages and private groups are end-to-end encrypted automatically, and your key never leaves your device."],
      ["Fully managed groups", "Admins, member management, and automatic key rotation when someone leaves."],
      ["Communities and channels", "Multi-room communities and public channels for announcements and followers."],
      ["Photos, video and files", "Send photos, video and files up to 24 MB, plus voice messages."],
      ["React, reply and edit", "Reply to specific messages, emoji reactions, edit within 48 hours, delete for everyone."],
      ["Disappearing messages", "They disappear after a day, a week, or 90 days."],
      ["Live indicators", "Typing now, online, and read receipts."],
      ["Organized chats", "Pin up to 5 chats, mute, archive, search, star, and forward."],
    ],
    privacyTitle: "Your privacy first",
    privacy: [
      ["End-to-end encryption", "X25519 and AES-256-GCM for private chats."],
      ["60-digit safety number", "To verify the other party's identity."],
      ["Encrypted backup", "For your keys, with a password only you know."],
      ["Two-factor authentication (TOTP)", "And sign-in with a Google account."],
    ],
    privacyNote:
      "End-to-end encryption covers private chats and private groups only. Public channels, communities, bot chats, and what you send to Wasl AI are not end-to-end encrypted, and the server sees metadata (who messaged whom and when).",
    privacyLink: "Read the privacy policy",
    aiTitle: "Wasl AI, your assistant inside the app",
    ai: ["Ask it anything", "Summarize a long chat, only with your consent", "Translate any message with one tap"],
    stepsTitle: "Four steps and you start chatting.",
    steps: [
      "Download the app from the button",
      "Open the file and allow installation from unknown sources",
      "Sign in with your email or Google account",
      "Save your backup password, then start chatting",
    ],
    faqTitle: "Questions everyone asks.",
    faq: [
      ["Is Wasl Chat free?", "Yes, completely free with no ads."],
      ["Is it on iPhone?", "Not yet; the current version is Android only and iPhone is coming."],
      ["Are calls available?", "Not currently; they are in the upcoming plans."],
      ["Are my chats safe?", "Private chats and private groups are end-to-end encrypted automatically, and we cannot read their content. Channels and communities are not end-to-end encrypted."],
      ["Why does Android ask to allow installation?", "Because the app is distributed directly from our site before Google Play release."],
      ["What if I forget my backup password?", "It cannot be recovered, and you will not be able to read old encrypted messages on a new device."],
    ],
    versionLine: `Version ${APP_VERSION} · Android · Free · iPhone coming soon`,
    webApp: "Or use the web version",
    ready: "Ready to start?",
    otherLang: "العربية",
    otherHref: "/",
  },
} as const;

export default function HomePage({ locale }: { locale: Locale }) {
  const t = content[locale];
  return (
    <div className="mx-auto max-w-6xl px-5">
      <header className="flex flex-wrap items-center gap-4 py-6">
        <span className="text-xl font-bold">{t.brand}</span>
        <nav className="flex gap-4 text-sm text-slate-300">
          {t.nav.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </nav>
        <span className="ms-auto flex items-center gap-3">
          <a className="text-sm text-accent" href={t.otherHref}>
            {t.otherLang}
          </a>
          <a
            className="rounded-full bg-accent px-4 py-2 font-semibold text-ink"
            href={APK_DOWNLOAD_URL}
          >
            {t.download}
          </a>
        </span>
      </header>

      <main>
        <section className="py-16 text-center">
          <p className="text-accent">{t.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-extrabold md:text-6xl">{t.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">{t.intro}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              className="rounded-full bg-accent px-6 py-3 font-bold text-ink"
              href={APK_DOWNLOAD_URL}
            >
              {t.download}
            </a>
            <a className="rounded-full border border-slate-600 px-6 py-3" href={WEB_APP_URL}>
              {t.webApp}
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-400">{t.versionLine}</p>
        </section>

        <section className="py-10">
          <h2 className="text-3xl font-bold">{t.featuresTitle}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {t.features.map(([title, body]) => (
              <article key={title} className="rounded-2xl bg-panel p-5">
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-slate-300">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="py-10">
          <h2 className="text-3xl font-bold">{t.privacyTitle}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {t.privacy.map(([title, body]) => (
              <article key={title} className="rounded-2xl bg-panel p-5">
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-slate-300">{body}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-slate-300">{t.privacyNote}</p>
          <a className="mt-3 inline-block text-accent" href={PRIVACY_URL}>
            {t.privacyLink}
          </a>
        </section>

        <section className="py-10">
          <h2 className="text-3xl font-bold">{t.aiTitle}</h2>
          <ul className="mt-5 list-disc space-y-2 ps-6 text-slate-200">
            {t.ai.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="py-10">
          <h2 className="text-3xl font-bold">{t.stepsTitle}</h2>
          <ol className="mt-5 list-decimal space-y-2 ps-6 text-slate-200">
            {t.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="py-10">
          <h2 className="text-3xl font-bold">{t.faqTitle}</h2>
          <div className="mt-6 space-y-4">
            {t.faq.map(([q, a]) => (
              <article key={q} className="rounded-2xl bg-panel p-5">
                <h3 className="font-bold">{q}</h3>
                <p className="mt-2 text-slate-300">{a}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="py-14 text-center">
          <h2 className="text-3xl font-bold">{t.ready}</h2>
          <a
            className="mt-6 inline-block rounded-full bg-accent px-6 py-3 font-bold text-ink"
            href={APK_DOWNLOAD_URL}
          >
            {t.download}
          </a>
          <p className="mt-4 text-sm text-slate-400">{t.versionLine}</p>
        </section>
      </main>

      <footer className="flex flex-wrap gap-4 border-t border-slate-800 py-8 text-sm text-slate-400">
        <span>{t.brand} © 2026</span>
        <a href={APK_DOWNLOAD_URL}>{t.download}</a>
        <a href={WEB_APP_URL}>{t.webApp}</a>
        <a href={PRIVACY_URL}>{t.privacyLink}</a>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </footer>
    </div>
  );
}
