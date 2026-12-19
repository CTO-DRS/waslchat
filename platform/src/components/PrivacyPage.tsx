"use client";
import { SiteChrome, type Locale } from "./SiteChrome";
import { PRIVACY_URL, SECURITY_IMAGE_URL } from "@/lib/site";
const SECTIONS = {
  ar: [["البيانات التي نجمعها","بيانات الحساب الأساسية اللازمة لتشغيل الخدمة، ولا نبيع بياناتك ولا نعرض إعلانات."],["التشفير","المحادثات الخاصة مشفّرة من طرف لطرف؛ لا نستطيع قراءة محتواها."],["المعالجون","نستخدم Supabase وFirebase وخدمات ذكاء اصطناعي بموافقتك الصريحة قبل أي إرسال."],["الحذف","يمكنك حذف حسابك، وتُحذف بياناتك خلال 30 يوماً."],["حقوقك","وفق نظام حماية البيانات الشخصية PDPL يمكنك الوصول إلى بياناتك وتصحيحها وحذفها."]],
  en: [["Data we collect","Basic account data needed to run the service. We never sell your data or show ads."],["Encryption","Private chats are end-to-end encrypted; we cannot read their content."],["Processors","We use Supabase and Firebase, and AI services only with your explicit consent before anything is sent."],["Deletion","You can delete your account; your data is removed within 30 days."],["Your rights","Under PDPL you can access, correct, and delete your data."]],
};
export default function PrivacyPage({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  return (
    <SiteChrome locale={locale}>
      <main id="main" className="flex-1 pb-24 md:pb-0">
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0"><div className="fx-blob fx-blob--a" /><div className="fx-blob fx-blob--b" /></div>
          <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 text-center sm:pb-16 sm:pt-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3.5 py-1.5 text-xs font-medium text-teal-700 dark:text-teal-300">✦ {ar ? "سارية منذ 7 نوفمبر 2026" : "Effective 7 November 2026"}</span>
            <h1 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              {ar ? <>سياسة <span className="fx-brand-gradient whitespace-nowrap">الخصوصية</span></> : <>Privacy <span className="fx-brand-gradient whitespace-nowrap">Policy</span></>}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {ar ? "خلاصة أمينة؛ النص الكامل المعتمد على موقعنا الرسمي هو المرجع." : "A faithful summary; the full approved text on our official site governs."}
            </p>
            <span className="mt-8 flex flex-wrap justify-center gap-3"><a href={ar ? "/security" : "/en/security"} className="inline-flex h-12 items-center rounded-full border border-teal-500/40 px-7 text-base font-semibold text-teal-700 transition-colors hover:bg-teal-500/10 dark:text-teal-300">{ar ? "الأمان والثقة" : "Security & Trust"}</a><a href={PRIVACY_URL} className="inline-flex h-12 items-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 px-7 text-base font-semibold text-white shadow-lg shadow-teal-500/25 transition-all hover:from-teal-400 hover:to-cyan-400">{ar ? "النص الكامل المعتمد" : "Full approved text"}</a></span>
          </div>
        </section>
        <section data-reveal className="mx-auto max-w-3xl px-4 pb-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SECURITY_IMAGE_URL} alt={ar ? "حماية وخصوصية وصل شات" : "Wasl Chat security and privacy"} loading="lazy" decoding="async" className="wasl-ring mb-6 aspect-[16/8] w-full rounded-[24px] border border-white/10 object-cover shadow-[0_24px_60px_-24px_rgba(20,184,166,0.5)]" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
          <div className="grid grid-cols-1 gap-3">
            {SECTIONS[locale].map(([title, body], i) => (
              <div key={title} className="rounded-2xl border border-border/70 bg-muted/30 p-4">
                <h2 className="text-sm font-semibold"><span className="me-2 font-extrabold tabular-nums text-teal-500">{i + 1}</span>{title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
