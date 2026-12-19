"use client";
import { SiteChrome, ZapIcon, type Locale } from "./SiteChrome";
import { APK_DOWNLOAD_URL, APP_VERSION, APK_SIZE, WEB_APP_URL, HERO_IMAGE_URL } from "@/lib/site";
import { InviteFriends } from "@/components/InviteFriends";
export default function DownloadPage({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const rows = ar
    ? [["الملف","wasl_chat.apk"],["الإصدار",APP_VERSION],["الحجم",APK_SIZE],["النظام","Android 8.0+"],["السعر","مجاني · بلا إعلانات"]]
    : [["File","wasl_chat.apk"],["Version",APP_VERSION],["Size",APK_SIZE],["System","Android 8.0+"],["Price","Free · no ads"]];
  const steps = ar
    ? ["حمّل ملف wasl_chat.apk من الزر أعلاه.","افتح الملف من إشعارات التحميل أو مجلد التنزيلات.","اسمح بالتثبيت من مصدر غير معروف عند الطلب.","افتح وصل شات وسجّل حسابك وابدأ المحادثة."]
    : ["Download wasl_chat.apk from the button above.","Open the file from notifications or Downloads.","Allow installation from unknown sources when asked.","Open Wasl Chat, create your account, and start chatting."];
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
          <InviteFriends locale={locale} className="mt-10 text-start" />
          <p className="mt-6 text-xs text-muted-foreground">{ar ? "المحادثات الخاصة مشفّرة من طرف لطرف؛ القنوات العامة ليست مشفّرة طرفياً بطبيعتها. نسخة آيفون قريباً." : "Private chats are end-to-end encrypted; public channels are not, by nature. iPhone version coming soon."}</p>
        </section>
      </main>
    </SiteChrome>
  );
}
