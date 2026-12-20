"use client";
import { useState } from "react";
import { SiteChrome, ZapIcon, type Locale } from "./SiteChrome";
import { APK_DOWNLOAD_URL, APP_VERSION, APK_SIZE, APK_SHA256, WEB_APP_URL, HERO_IMAGE_URL } from "@/lib/site";
import { InviteFriends } from "@/components/InviteFriends";
import DownloadCounter from "@/components/DownloadCounter";
export default function DownloadPage({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const rows = ar
    ? [["الملف","wasl_chat.apk"],["الإصدار",APP_VERSION],["الحجم",APK_SIZE],["النظام","Android 8.0+"],["السعر","مجاني · بلا إعلانات"]]
    : [["File","wasl_chat.apk"],["Version",APP_VERSION],["Size",APK_SIZE],["System","Android 8.0+"],["Price","Free · no ads"]];
  const steps = ar
    ? ["حمّل ملف wasl_chat.apk من الزر أعلاه.","افتح الملف من إشعارات التحميل أو مجلد التنزيلات.","اسمح بالتثبيت من مصدر غير معروف عند الطلب.","افتح وصل شات وسجّل حسابك وابدأ المحادثة."]
    : ["Download wasl_chat.apk from the button above.","Open the file from notifications or Downloads.","Allow installation from unknown sources when asked.","Open Wasl Chat, create your account, and start chatting."];
  // Only limits confirmed in our own docs/release are stated as numbers.
  // Anything not yet confirmed is labelled "announced soon", never invented.
  const limits: [string, string][] = ar
    ? [["النظام المدعوم","Android 8.0+"],["حجم الملف",APK_SIZE],["الإصدار الحالي",APP_VERSION],["التذكيرات المحلية","حتى 50"],["الرسائل المجدولة","20 لكل محادثة · 100 إجمالاً"],["مجلدات المحادثات","حتى 20"],["أعضاء المجموعة","يُعلن قريباً"],["مشاركو المكالمة","يُعلن قريباً"],["حد حجم الملف المرسل","يُعلن قريباً"]]
    : [["Supported system","Android 8.0+"],["File size",APK_SIZE],["Current version",APP_VERSION],["Local reminders","Up to 50"],["Scheduled messages","20 per chat · 100 total"],["Chat folders","Up to 20"],["Group members","Announced soon"],["Call participants","Announced soon"],["Sent file size limit","Announced soon"]];
  const [copiedHash, setCopiedHash] = useState(false);
  async function copyHash() {
    try {
      await navigator.clipboard.writeText(APK_SHA256);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = APK_SHA256;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch {}
      ta.remove();
    }
    setCopiedHash(true);
    window.setTimeout(() => setCopiedHash(false), 3000);
  }
  return (
    <SiteChrome locale={locale}>
      <main id="main" className="flex-1 pb-24 md:pb-0">
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0"><div className="fx-blob fx-blob--a" /><div className="fx-blob fx-blob--b" /></div>
          <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 text-center sm:pb-16 sm:pt-20">
            <span className="mx-auto grid size-[72px] place-items-center rounded-[18px] bg-gradient-to-br from-teal-400 via-cyan-500 to-sky-500 text-white shadow-lg shadow-teal-500/30"><ZapIcon className="size-8" /></span>
            <p className="mt-4 text-xs font-medium text-muted-foreground">Social · {ar ? "مراسلة" : "Messaging"} · v{APP_VERSION}</p>
            <h1 className="mx-auto mt-2 max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              {ar ? <>تحميل <span className="fx-brand-gradient whitespace-nowrap">وصل شات</span></> : <>Download <span className="fx-brand-gradient whitespace-nowrap">Wasl Chat</span></>}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {ar ? "الإصدار الرسمي لأندرويد، مباشرة وبلا وسيط." : "The official Android release, direct with no middleman."}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={APK_DOWNLOAD_URL} className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 px-7 text-base font-semibold text-white shadow-lg shadow-teal-500/25 transition-all hover:from-teal-400 hover:to-cyan-400 hover:shadow-teal-500/40">↓ {ar ? "حمّل APK لأندرويد" : "Download APK for Android"}</a>
              <a href={WEB_APP_URL} className="inline-flex h-12 items-center rounded-full border bg-background px-7 text-base font-medium hover:bg-accent">{ar ? "استخدم نسخة الويب" : "Use the web app"}</a>
            </div>
            <DownloadCounter ar={ar} />
            <div className="mt-5 flex flex-wrap justify-center gap-1.5">{["chat","arabic","privacy","ai"].map((tag)=>(<span key={tag} className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">{tag}</span>))}</div>
          </div>
        </section>
        <section data-reveal className="mx-auto max-w-3xl px-4 pb-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={HERO_IMAGE_URL} alt={ar ? "وصل شات على الهاتف" : "Wasl Chat on a phone"} loading="lazy" decoding="async" className="wasl-ring mb-6 aspect-[16/8] w-full rounded-[24px] border border-white/10 object-cover shadow-[0_24px_60px_-24px_rgba(20,184,166,0.5)]" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
          <div className="overflow-hidden rounded-2xl border bg-card">
            {rows.map(([k,v])=>(<div key={k} className="flex items-center justify-between gap-4 border-b px-4 py-3 text-sm last:border-b-0"><span className="text-muted-foreground">{k}</span><span className="font-semibold tabular-nums" dir="ltr">{v}</span></div>))}
          </div>
          <h2 className="mb-5 mt-10 text-xl font-bold tracking-tight">{ar ? "خطوات التثبيت" : "Install steps"}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {steps.map((step,i)=>(<div key={step} className="rounded-2xl border border-border/70 bg-muted/30 p-4"><p className="text-xl font-extrabold tabular-nums text-teal-500">{i+1}</p><p className="mt-1 text-sm text-muted-foreground">{step}</p></div>))}
          </div>
          <section id="checksum" aria-labelledby="checksum-heading" className="wasl-ring mt-10 scroll-mt-28 rounded-[26px] border border-teal-500/25 bg-teal-500/5 p-5 sm:p-6">
            <h2 id="checksum-heading" className="text-xl font-extrabold tracking-tight">{ar ? "بصمة التحقق SHA-256" : "SHA-256 checksum"}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {ar
                ? <>بصمة ملف <span dir="ltr" className="font-semibold">wasl_chat.apk</span> للإصدار {APP_VERSION} كما نُشر رسمياً. قارنها قبل التثبيت لتتأكد أن الملف الذي وصلك هو نفسه بلا أي تعديل.</>
                : <>The fingerprint of <span dir="ltr" className="font-semibold">wasl_chat.apk</span> for version {APP_VERSION} as officially published. Compare it before installing to confirm the file you received is unchanged.</>}
            </p>
            <p dir="ltr" className="mt-4 break-all rounded-2xl border border-border/70 bg-background/70 p-4 text-start font-mono text-xs leading-relaxed sm:text-sm">{APK_SHA256}</p>
            <button type="button" onClick={copyHash} aria-live="polite"
              className="wasl-grad wasl-shine mt-4 flex min-h-12 w-full items-center justify-center rounded-full px-5 text-sm font-bold text-white shadow-lg shadow-teal-500/30 transition-transform hover:scale-[1.02] active:scale-95 sm:w-auto">
              {copiedHash ? (ar ? "نُسخت البصمة ✓" : "Checksum copied ✓") : (ar ? "نسخ البصمة" : "Copy checksum")}
            </button>
            <h3 className="mt-6 text-sm font-bold">{ar ? "كيف تتحقق من جوالك؟" : "How to verify on your phone"}</h3>
            <ol className="mt-2 list-decimal space-y-1.5 ps-5 text-sm leading-relaxed text-muted-foreground">
              {(ar
                ? ["انسخ البصمة من الزر أعلاه.","افتح مدير ملفات يعرض SHA-256 في خصائص الملف، واختر wasl_chat.apk من مجلد التنزيلات.","الصق البصمة في خانة المقارنة إن وُجدت، أو قارنها حرفاً بحرف.","إن اختلف أي حرف: لا تثبّت الملف، واحذفه وحمّله من جديد من هذه الصفحة فقط."]
                : ["Copy the checksum with the button above.","Open a file manager that shows SHA-256 in file properties, and pick wasl_chat.apk from Downloads.","Paste the checksum into its compare field if it has one, or compare character by character.","If any character differs: do not install. Delete the file and download it again from this page only."]
              ).map((step) => (<li key={step}>{step}</li>))}
            </ol>
          </section>
          <section id="limits" aria-labelledby="limits-heading" className="mt-10 scroll-mt-28">
            <h2 id="limits-heading" className="text-xl font-extrabold tracking-tight">{ar ? "الحدود بصراحة" : "Limits, plainly"}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {ar ? "الأرقام المؤكدة فقط. ما لم يُحسم بعد نكتبه «يُعلن قريباً» بدل اختراع رقم." : "Confirmed numbers only. Anything not settled yet says “announced soon” instead of inventing a figure."}
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border bg-card">
              {limits.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 border-b px-4 py-3 text-sm last:border-b-0">
                  <span className="text-muted-foreground">{k}</span>
                  <span className={`font-semibold tabular-nums ${v.includes("قريباً") || v.includes("soon") ? "text-amber-600 dark:text-amber-400" : ""}`}>{v}</span>
                </div>
              ))}
            </div>
          </section>
          <section id="iphone" aria-labelledby="iphone-heading" className="mt-10 scroll-mt-28 rounded-[26px] border border-border/70 bg-muted/30 p-5 sm:p-6">
            <h2 id="iphone-heading" className="text-xl font-extrabold tracking-tight">{ar ? "على آيفون؟" : "On iPhone?"}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {ar
                ? "لا يوجد تطبيق iOS في المتجر بعد، ولا ندّعي غير ذلك. اليوم تصل إلى حسابك ومحادثاتك من نسخة الويب، وتضيفها إلى الشاشة الرئيسية لتعمل كأيقونة تطبيق."
                : "There is no iOS app in the store yet, and we will not pretend otherwise. Today you reach your account and chats through the web app, and you can add it to your Home Screen so it opens like an app icon."}
            </p>
            <ol className="mt-4 list-decimal space-y-1.5 ps-5 text-sm leading-relaxed text-muted-foreground">
              {(ar
                ? ["افتح نسخة الويب من الزر أدناه في Safari وسجّل دخولك بحسابك نفسه.","اضغط زر المشاركة في Safari.","اختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة».","افتح أيقونة وصل شات من شاشتك الرئيسية بعد ذلك مباشرة."]
                : ["Open the web app from the button below in Safari and sign in with the same account.","Tap the Share button in Safari.","Choose “Add to Home Screen”, then “Add”.","After that, open the Wasl Chat icon straight from your Home Screen."]
              ).map((step) => (<li key={step}>{step}</li>))}
            </ol>
            <a href={WEB_APP_URL} className="mt-5 flex min-h-12 w-full items-center justify-center rounded-full border bg-background px-5 text-sm font-bold transition-colors hover:bg-accent sm:w-auto sm:inline-flex">
              {ar ? "افتح نسخة الويب على آيفون" : "Open the web app on iPhone"}
            </a>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              {ar
                ? "بصراحة: إشعارات نسخة الويب على آيفون محدودة مقارنة بتطبيق أندرويد، وبعض مزايا الجهاز قد لا تعمل. حسابك ومحادثاتك نفسها بلا حساب ثانٍ."
                : "Plainly: web notifications on iPhone are limited compared with the Android app, and some device features may not work. It is the same account and chats, no second account."}
            </p>
          </section>
          <InviteFriends locale={locale} className="mt-10 text-start" />
          <p className="mt-6 text-xs text-muted-foreground">{ar ? "المحادثات الخاصة مشفّرة من طرف لطرف؛ القنوات العامة ليست مشفّرة طرفياً بطبيعتها. وعلى آيفون: نسخة الويب اليوم كما في قسم «على آيفون؟» أعلاه." : "Private chats are end-to-end encrypted; public channels are not, by nature. On iPhone: the web app today, as in the “On iPhone?” section above."}</p>
        </section>
      </main>
    </SiteChrome>
  );
}
