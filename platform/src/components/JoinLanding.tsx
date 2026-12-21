"use client";
import { useState } from "react";
import { SiteChrome, type Locale } from "./SiteChrome";
import { APK_DOWNLOAD_URL, APP_VERSION, APK_SIZE, WEB_APP_URL } from "@/lib/site";

// Landing for group invite links waslchat.app/join?g=<code>. Until now
// this path did not exist on the platform, so an invitee without the
// app landed on a 404. Honest by design: it does not claim the group
// exists and shows no group data — joining inside the app is the proof,
// and a revoked or expired code is refused there.
export default function JoinLanding({ locale, code }: { locale: Locale; code: string | null }) {
  const ar = locale === "ar";
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  async function copyCode() {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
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
        "من «محادثة جديدة» اختر «انضمام إلى مجموعة برمز دعوة» والصق الرمز أعلاه.",
      ]
    : [
        "Download and install Wasl Chat, or open the web app in your browser.",
        "Create your account — no phone number, no ads.",
        "In “New chat”, choose “Join a group with an invite code” and paste the code above.",
      ];
  return (
    <SiteChrome locale={locale}>
      <main id="main" className="flex-1 pb-24 md:pb-0">
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
            <p className="text-sm font-semibold text-teal-600 dark:text-teal-400">
              {ar ? "دعوة إلى مجموعة على وصل شات" : "A group invitation on Wasl Chat"}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
              {ar ? "انضم إلى المجموعة" : "Join the group"}
            </h1>
            {code ? (
              <>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                  {ar
                    ? "أحدهم يدعوك إلى مجموعة خاصة على وصل شات — بيتك الرقمي: خصوصية بلا إعلانات ولا بيع بيانات. لا نعرض بيانات المجموعة هنا؛ الانضمام داخل التطبيق هو الإثبات، والرمز الملغي أو المنتهي يُرفض هناك."
                    : "Someone invites you to a private group on Wasl Chat — your digital home: privacy with no ads and no data selling. We show no group data here; joining inside the app is the proof, and a revoked or expired code is refused there."}
                </p>
                <p className="mt-6 text-sm font-semibold text-muted-foreground">
                  {ar ? "رمز الدعوة" : "Invite code"}
                </p>
                <p className="mt-1 text-3xl font-extrabold tracking-widest" dir="ltr">
                  {code}
                </p>
              </>
            ) : (
              <p role="alert" className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                {ar
                  ? "هذا الرابط ناقص: لا يحمل رمز دعوة صالحاً. اطلب من صاحب الدعوة إرسال الرابط كاملاً كما هو، أو الصق الرمز داخل التطبيق من «محادثة جديدة ← انضمام إلى مجموعة برمز دعوة»."
                  : "This link is incomplete: it carries no valid invite code. Ask the inviter to send the full link as-is, or paste the code inside the app from “New chat → Join a group with an invite code”."}
              </p>
            )}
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
              {code ? (
                <button
                  type="button"
                  onClick={copyCode}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-surface px-7 text-base font-bold transition hover:opacity-90"
                >
                  {copied ? (ar ? "نُسخ ✓" : "Copied ✓") : ar ? "نسخ رمز الدعوة" : "Copy invite code"}
                </button>
              ) : null}
            </div>
            {copyFailed ? (
              <p role="alert" className="mt-3 text-sm font-semibold text-red-600 dark:text-red-400">
                {ar ? "تعذّر النسخ — انسخ الرمز يدوياً من أعلاه." : "Copy failed — copy the code manually from above."}
              </p>
            ) : null}
            {code ? (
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
            ) : null}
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
