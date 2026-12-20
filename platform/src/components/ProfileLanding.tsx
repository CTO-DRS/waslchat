"use client";
import { useState } from "react";
import { SiteChrome, type Locale } from "./SiteChrome";
import { APK_DOWNLOAD_URL, APP_VERSION, APK_SIZE, WEB_APP_URL } from "@/lib/site";

// Landing for invite links waslchat.app/@username. Honest by design: it
// does not claim the account exists and shows no profile data — it gets
// the invitee into the app, where searching the username is the proof.
export default function ProfileLanding({ locale, username }: { locale: Locale; username: string }) {
  const ar = locale === "ar";
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  async function copyUsername() {
    try {
      await navigator.clipboard.writeText(`@${username}`);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopyFailed(true);
    }
  }
  const steps = ar
    ? [
        "حمّل وصل شات وثبّته، أو افتح نسخة الويب من المتصفح.",
        "أنشئ حسابك — بلا رقم هاتف وبلا إعلانات.",
        `ابحث عن @${username} داخل التطبيق وابدأ المحادثة.`,
      ]
    : [
        "Download and install Wasl Chat, or open the web app in your browser.",
        "Create your account — no phone number, no ads.",
        `Search for @${username} inside the app and start chatting.`,
      ];
  return (
    <SiteChrome locale={locale}>
      <main id="main" className="flex-1 pb-24 md:pb-0">
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
            <p className="text-sm font-semibold text-teal-600 dark:text-teal-400">
              {ar ? "دعوة إلى وصل شات" : "An invitation to Wasl Chat"}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl" dir="ltr">
              @{username}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              {ar
                ? "صاحب هذا الرابط يدعوك للتواصل معه على وصل شات — بيتك الرقمي: خصوصية بلا إعلانات ولا بيع بيانات. لا نعرض بيانات ملف هنا؛ وجود الحساب يثبت بالبحث عنه داخل التطبيق."
                : "The owner of this link invites you to connect on Wasl Chat — your digital home: privacy with no ads and no data selling. We show no profile data here; searching inside the app is how you confirm the account."}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={APK_DOWNLOAD_URL}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-l from-teal-500 to-cyan-500 px-7 text-base font-bold text-white shadow-lg transition hover:opacity-90"
              >
                {ar ? `تحميل التطبيق · ${APP_VERSION} · ${APK_SIZE}` : `Download the app · ${APP_VERSION} · ${APK_SIZE}`}
              </a>
              <a
                href={WEB_APP_URL}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-surface px-7 text-base font-bold transition hover:opacity-90"
              >
                {ar ? "فتح نسخة الويب" : "Open the web app"}
              </a>
              <button
                type="button"
                onClick={copyUsername}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-surface px-7 text-base font-bold transition hover:opacity-90"
              >
                {copied ? (ar ? "نُسخ ✓" : "Copied ✓") : ar ? "نسخ اسم المستخدم" : "Copy username"}
              </button>
            </div>
            {copyFailed ? (
              <p role="alert" className="mt-3 text-sm font-semibold text-red-600 dark:text-red-400">
                {ar ? "تعذّر النسخ — انسخ الاسم يدوياً من العنوان أعلاه." : "Copy failed — copy the name manually from above."}
              </p>
            ) : null}
            <ol className="mx-auto mt-12 max-w-xl space-y-3 text-start">
              {steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-l from-teal-500 to-cyan-500 text-sm font-extrabold text-white">
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-muted-foreground">
              {ar ? "على آيفون؟ " : "On iPhone? "}
              <a className="font-bold text-teal-600 underline dark:text-teal-400" href={ar ? "/download#iphone" : "/en/download#iphone"}>
                {ar ? "أضف نسخة الويب إلى الشاشة الرئيسية" : "Add the web app to your home screen"}
              </a>
            </p>
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
