"use client";
import { useState } from "react";
import { SiteChrome, type Locale } from "./SiteChrome";
import { APK_DOWNLOAD_URL, APP_VERSION, APK_SIZE, WEB_APP_URL } from "@/lib/site";
import type { SpaceKind } from "@/lib/spaceLink";

// Landing for public space links waslchat.app/channel/<uuid> and
// waslchat.app/community/<uuid>. Until now these paths did not exist
// on the platform, so an invitee without the app landed on a 404.
// Honest by design: it does not claim the space exists and shows no
// space data — joining inside the app is the proof, and a private or
// deleted space is refused there.
export default function SpaceLanding({
  locale,
  kind,
  id,
}: {
  locale: Locale;
  kind: SpaceKind;
  id: string;
}) {
  const ar = locale === "ar";
  const channel = kind === "channel";
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const link = `https://waslchat.app/${kind}/${id}`;
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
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
        channel
          ? "افتح هذا الرابط نفسه بعد الدخول، فيتابع التطبيق القناة ويفتحها لك."
          : "افتح هذا الرابط نفسه بعد الدخول، فيضمّك التطبيق إلى المجتمع ويفتحه لك.",
      ]
    : [
        "Download and install Wasl Chat, or open the web app in your browser.",
        "Create your account — no phone number, no ads.",
        channel
          ? "Open this same link after signing in and the app follows the channel and opens it for you."
          : "Open this same link after signing in and the app joins the community and opens it for you.",
      ];
  return (
    <SiteChrome locale={locale}>
      <main id="main" className="flex-1 pb-24 md:pb-0">
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
            <p className="text-sm font-semibold text-teal-600 dark:text-teal-400">
              {ar
                ? channel
                  ? "دعوة إلى قناة على وصل شات"
                  : "دعوة إلى مجتمع على وصل شات"
                : channel
                  ? "A channel invitation on Wasl Chat"
                  : "A community invitation on Wasl Chat"}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
              {ar
                ? channel
                  ? "تابع القناة"
                  : "انضم إلى المجتمع"
                : channel
                  ? "Follow the channel"
                  : "Join the community"}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              {ar
                ? channel
                  ? "أحدهم يدعوك إلى قناة عامة على وصل شات — بيتك الرقمي: خصوصية بلا إعلانات ولا بيع بيانات. لا نعرض بيانات القناة هنا؛ المتابعة داخل التطبيق هي الإثبات، والقناة غير العامة أو المحذوفة تُرفض هناك."
                  : "أحدهم يدعوك إلى مجتمع عام على وصل شات — بيتك الرقمي: خصوصية بلا إعلانات ولا بيع بيانات. لا نعرض بيانات المجتمع هنا؛ الانضمام داخل التطبيق هو الإثبات، والمجتمع غير العام أو المحذوف يُرفض هناك."
                : channel
                  ? "Someone invites you to a public channel on Wasl Chat — your digital home: privacy with no ads and no data selling. We show no channel data here; following inside the app is the proof, and a non-public or deleted channel is refused there."
                  : "Someone invites you to a public community on Wasl Chat — your digital home: privacy with no ads and no data selling. We show no community data here; joining inside the app is the proof, and a non-public or deleted community is refused there."}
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
                onClick={copyLink}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-surface px-7 text-base font-bold transition hover:opacity-90"
              >
                {copied ? (ar ? "نُسخ ✓" : "Copied ✓") : ar ? "نسخ الرابط" : "Copy link"}
              </button>
            </div>
            {copyFailed ? (
              <p role="alert" className="mt-3 text-sm font-semibold text-red-600 dark:text-red-400">
                {ar ? "تعذّر النسخ — انسخ الرابط من شريط العنوان." : "Copy failed — copy the link from the address bar."}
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
