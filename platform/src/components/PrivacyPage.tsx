import { CONTACT_EMAIL, PRIVACY_URL } from "@/lib/site";
import { Backdrop, Footer, Header, type Locale } from "./SiteChrome";
import { Glow, Reveal } from "./Interactive";

// Faithful summary of the live policy at waslchat.app/privacy/ (effective
// 7 November 2026), condensed for the platform. The live full text remains
// the authoritative version and is linked at the top and bottom; do not
// treat this summary as a replacement until the owner approves a verbatim
// migration.
const c = {
  ar: {
    eyebrow: "سياسة الخصوصية وشروط الاستخدام",
    title: "خصوصيتك، بلغة واضحة",
    meta: "تاريخ السريان: 7 نوفمبر 2026 · الحزمة: app.waslchat.wasl_chat · المشغّل: مطوّر وصل شات، المملكة العربية السعودية",
    summaryNote: "هذه خلاصة أمينة للسياسة الحية، والنص الكامل المعتمد على الرابط التالي:",
    full: "النص الكامل على waslchat.app/privacy",
    sections: [
      ["عن التطبيق", "وصل شات تطبيق أندرويد للمراسلة والمجتمعات: محادثات مباشرة ومجموعات ومجتمعات وقنوات ورسائل صوتية وصور، مع مساعد ذكاء اصطناعي اختياري اسمه Wasl AI. يديره مطوّر وصل شات في المملكة العربية السعودية."],
      ["البيانات التي نجمعها", "بيانات الحساب (البريد واسم المستخدم وكلمة المرور محفوظة مجزّأة لدى مزوّد المصادقة، أو اسمك وبريدك وصورتك من Google بنطاقات openid وemail وprofile فقط)، والمحتوى الذي ترسله، ورمز الجهاز لإشعارات الدفع، وحالة الاتصال وآخر ظهور وإشعارات القراءة ومؤشر الكتابة، وعامل التحقق بخطوتين إن فعّلته. لا نجمع موقعك ولا جهات اتصالك ولا معرّفات الإعلانات، ولا نبيع البيانات ولا نعرض إعلانات."],
      ["المحتوى والتشفير", "في المحادثات الخاصة والمجموعات الخاصة تصلنا الرسائل والصور والرسائل الصوتية مشفّرة من طرف لطرف فلا نستطيع قراءتها؛ وفي القنوات والمجتمعات ومحادثات البوتات نخزّنها بلا هذا التشفير."],
      ["كيف نستخدم البيانات", "لتشغيل الخدمة فقط: إنشاء حسابك وتأمينه، توصيل الرسائل والإشعارات، عرض حالة الاتصال وإشعارات القراءة، وتشغيل ميزات Wasl AI فقط عندما تستخدمها."],
      ["مزوّدو الخدمة", "Supabase لقاعدة البيانات والمصادقة وتخزين الملفات على خوادم في فرانكفورت بالاتحاد الأوروبي؛ Google Firebase Cloud Messaging لإشعارات الدفع؛ Google Gemini API ويستقبل فقط النص الذي ترسله إلى Wasl AI (وفي فئته المجانية قد تستخدم Google المحتوى لتحسين منتجاتها، فلا ترسل معلومات حساسة)؛ وتسجيل الدخول بـGoogle فقط إن اخترته."],
      ["الأمان", "تشفير أثناء النقل والتخزين لدى مزوّدينا، وأمان على مستوى الصفوف يحصر كل مستخدم في محادثاته، وملفات وسائط في تخزين خاص بروابط محدودة المدة، وتحقق بخطوتين اختياري. التشفير الطرفي التلقائي (X25519 وHKDF وAES-256-GCM) للمحادثات الفردية والمجموعات الخاصة، ومفتاحك الخاص يبقى على جهازك. غير مشفّر طرفياً: القنوات العامة والمجتمعات ومحادثات البوتات والحسابات الرسمية ونص Wasl AI الذي توافق على إرساله. يرى الخادم بيانات وصفية مثل من راسل من ومتى وأعضاء المجموعات. لا يوجد نظام آمن بنسبة 100%."],
      ["الاحتفاظ والحذف", `نحتفظ بالبيانات ما دام حسابك نشطاً. لحذف حسابك وبياناتك راسل ${CONTACT_EMAIL} من بريد حسابك وسنحذفها خلال 30 يوماً. الرسائل التي أرسلتها لآخرين في المحادثات الجماعية قد تبقى ظاهرة لهم حتى تُحذف.`],
      ["حقوقك والأطفال وبيانات Google", "لك حق الوصول إلى بياناتك وتصحيحها وحذفها والاعتراض على معالجتها وفق القانون المعمول به ومنه نظام حماية البيانات الشخصية السعودي (PDPL). التطبيق غير موجّه للأطفال دون 13 عاماً. نستخدم بيانات Google فقط لتسجيل دخولك وعرض اسمك وصورتك داخل التطبيق، التزاماً بسياسة بيانات مستخدمي Google API ومتطلبات الاستخدام المحدود."],
      ["شروط الاستخدام", "استخدم التطبيق وفق القانون، ولا ترسل محتوى غير قانوني أو مسيئاً أو رسائل مزعجة. قد نعلّق الحسابات المخالفة. يُقدَّم التطبيق «كما هو» دون أي ضمانات، وقد تكون إجابات Wasl AI غير دقيقة."],
      ["التغييرات والتواصل", `نحدّث هذه الصفحة وتاريخ السريان عند أي تغيير. لأي طلب — الوصول إلى البيانات أو تصحيحها أو حذف الحساب — راسلنا على ${CONTACT_EMAIL}.`],
    ],
  },
  en: {
    eyebrow: "Privacy Policy & Terms of Use",
    title: "Your privacy, in plain language",
    meta: "Effective date: 7 November 2026 · Package: app.waslchat.wasl_chat · Operator: the Wasl Chat developer, Saudi Arabia",
    summaryNote: "This is a faithful summary of the live policy; the authoritative full text is at:",
    full: "Full text at waslchat.app/privacy",
    sections: [
      ["About the app", "Wasl Chat is an Android messaging and communities app: direct chats, groups, communities, channels, voice notes and images, with an optional AI assistant, Wasl AI. It is operated by the Wasl Chat developer in Saudi Arabia."],
      ["Data we collect", "Account data (email, username and a hashed password held by our authentication provider, or your name, email and profile picture from Google with openid, email and profile scopes only), the content you send, a push-notification device token, online/last-seen status, read receipts and typing indicators, and a two-factor factor if you enable it. We do not collect location, contacts or advertising IDs, we do not sell data, and we show no ads."],
      ["Content and encryption", "In private chats and private groups, messages, images and voice notes reach us end-to-end encrypted and we cannot read them; in channels, communities and bot chats they are stored without end-to-end encryption."],
      ["How we use data", "Only to run the service: create and secure your account, deliver messages and notifications, show presence and read receipts, and run Wasl AI features only when you use them."],
      ["Service providers", "Supabase for database, authentication and file storage on servers in Frankfurt, EU; Google Firebase Cloud Messaging for push notifications; Google Gemini API, which receives only the text you send to Wasl AI (on Google's free tier Google may use submitted content to improve its products, so do not send sensitive information); and Google Sign-In only if you choose it."],
      ["Security", "Encryption in transit and at rest with our providers, database row-level security limiting each user to their own conversations, private media storage with time-limited links, and optional two-factor authentication. Automatic end-to-end encryption (X25519, HKDF, AES-256-GCM) covers one-to-one chats and private groups, and your private key stays on your device. Not end-to-end encrypted: public channels, communities, bot and official-account chats, and Wasl AI text you agree to send. The server sees metadata such as who messaged whom, when, and group membership. No system is 100% secure."],
      ["Retention and deletion", `We keep data while your account is active. To delete your account and data, email ${CONTACT_EMAIL} from your account email and we delete it within 30 days. Messages you sent to others in group chats may remain visible to them until deleted.`],
      ["Your rights, children, Google data", "You may request access, correction, deletion and objection under applicable law, including Saudi Arabia's Personal Data Protection Law (PDPL). The app is not directed at children under 13. Google data is used only to sign you in and show your name and picture in the app, under the Google API Services User Data Policy including Limited Use."],
      ["Terms of use", "Use the app lawfully; do not send illegal, abusive or spam content. We may suspend accounts that break these terms. The app is provided “as is” without warranties, and Wasl AI answers may be inaccurate."],
      ["Changes and contact", `We update this page and its effective date when the policy changes. For any request — data access, correction, or account deletion — email ${CONTACT_EMAIL}.`],
    ],
  },
} as const;

export default function PrivacyPage({ locale }: { locale: Locale }) {
  const t = c[locale];
  return (
    <div className="relative min-h-screen">
      <Header locale={locale} />
      <main>
        <section className="relative overflow-hidden pb-16 pt-40 sm:pt-44 lg:pt-32">
          <Backdrop />
          <div aria-hidden="true" className="text-outline-faint pointer-events-none absolute -top-6 end-0 select-none text-[30vw] font-black leading-none lg:text-[15rem]">🛡️</div>
          <div className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:ps-36">
            <p className="anim-rise text-sm font-black uppercase tracking-widest text-teal-300">🛡️ {t.eyebrow}</p>
            <h1 className="anim-rise anim-rise-1 mt-8 max-w-3xl text-6xl font-black leading-[1.05] sm:text-8xl">{t.title}</h1>
            <p className="anim-rise anim-rise-2 mt-6 leading-8 text-slate-400">{t.meta}</p>
            <p className="glass-deep anim-rise anim-rise-3 mt-8 rounded-3xl border-teal-300/25 px-6 py-5 leading-8 text-slate-300">
              {t.summaryNote}{" "}
              <a href={PRIVACY_URL} className="font-black text-teal-300 hover:text-teal-200">{t.full}</a>
            </p>
            <nav aria-label={t.eyebrow} className="anim-rise anim-rise-4 mt-8 flex flex-wrap gap-2.5">
              {t.sections.map(([title], i) => (
                <a key={title} href={`#privacy-${i + 1}`} className="glass flex min-h-[52px] items-center rounded-2xl px-5 text-sm font-bold text-slate-200 transition hover:border-teal-300/60 hover:text-teal-100">
                  <span className="text-gradient me-2 font-black">{i + 1}</span>{title}
                </a>
              ))}
            </nav>
          </div>
        </section>
        <section className="relative pb-24">
          <div className="mx-auto max-w-5xl space-y-6 px-5 sm:px-8 lg:ps-36">
            {t.sections.map(([title, body], i) => (
              <Reveal key={title} delay={Math.min(i, 3) * 70} className={i % 2 ? "sm:ms-16" : "sm:me-16"}>
                <Glow className="glass card-hover scroll-mt-28 rounded-[2.4rem_0.8rem_2.4rem_0.8rem] p-8 sm:p-10">
                  <article id={`privacy-${i + 1}`} className="scroll-mt-28">
                    <h2 className="flex items-baseline gap-3 text-2xl font-black">
                      <span className="text-gradient text-4xl" aria-hidden="true">{i + 1}</span>{title}
                    </h2>
                    <p className="mt-3 leading-9 text-slate-300">{body}</p>
                  </article>
                </Glow>
              </Reveal>
            ))}
            <p className="pt-4 text-center">
              <a href={PRIVACY_URL} className="inline-flex min-h-[56px] items-center font-black text-teal-200 underline decoration-teal-300/60 decoration-2 underline-offset-8">{t.full}</a>
            </p>
            <nav aria-label={t.eyebrow} className="anim-rise anim-rise-4 mt-8 flex flex-wrap gap-2.5">
              {t.sections.map(([title], i) => (
                <a key={title} href={`#privacy-${i + 1}`} className="glass flex min-h-[52px] items-center rounded-2xl px-5 text-sm font-bold text-slate-200 transition hover:border-teal-300/60 hover:text-teal-100">
                  <span className="text-gradient me-2 font-black">{i + 1}</span>{title}
                </a>
              ))}
            </nav>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
