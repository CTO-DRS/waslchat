"use client";
import { useEffect, useState } from "react";
import type { Locale } from "@/components/SiteChrome";

// Invite-your-people section. Plain share links + copy + Web Share API.
// No tracking parameters and no personal data: the only URL shared is the
// public download page.
const INVITE_URL = "https://waslchat.app/download";

const t = {
  ar: {
    title: "ادعُ ناسك",
    sub: "وصل شات يكبر بناسه. أرسل الدعوة لمن تريد محادثته بخصوصية — بلا تتبّع وبلا بيانات شخصية في الرابط.",
    text: "تعال جرّب وصل شات معي: مراسلة عربية بخصوصية تامة، محادثات خاصة مشفّرة من طرف لطرف وبلا إعلانات. حمّله من هنا:",
    copy: "نسخ نص الدعوة",
    copied: "نُسخت الدعوة ✓ الصقها أين تريد",
    share: "مشاركة…",
    whatsapp: "واتساب",
    telegram: "تيليغرام",
    x: "إكس",
    previewLabel: "نص الدعوة الجاهز",
  },
  en: {
    title: "Invite your people",
    sub: "Wasl Chat grows with its people. Send the invite to whoever you want to chat with privately — no tracking, no personal data in the link.",
    text: "Come try Wasl Chat with me: Arabic-first messaging in complete privacy, end-to-end encrypted private chats and no ads. Get it here:",
    copy: "Copy invite text",
    copied: "Invite copied ✓ paste it anywhere",
    share: "Share…",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    x: "X",
    previewLabel: "Ready-to-send invite text",
  },
};

export function InviteFriends({ locale, className = "" }: { locale: Locale; className?: string }) {
  const s = t[locale];
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const message = `${s.text} ${INVITE_URL}`;
  const enc = encodeURIComponent(message);
  const encUrl = encodeURIComponent(INVITE_URL);
  const encText = encodeURIComponent(s.text);

  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      // Clipboard API unavailable (older browser / permissions): fall back
      // to a temporary textarea + execCommand so copy still works.
      const ta = document.createElement("textarea");
      ta.value = message;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch {}
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 3000);
  }

  async function share() {
    try {
      await navigator.share({ title: s.title, text: s.text, url: INVITE_URL });
    } catch {
      // User dismissed the share sheet, or sharing failed: stay silent.
    }
  }

  const linkCls =
    "flex min-h-12 items-center justify-center rounded-full border border-teal-500/30 bg-teal-500/5 px-4 text-sm font-semibold transition-colors hover:border-teal-500/60 hover:bg-teal-500/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/30";

  return (
    <section id="invite" aria-labelledby="invite-heading" className={`wasl-ring rounded-[26px] border border-teal-500/25 bg-teal-500/5 p-5 sm:p-6 ${className}`}>
      <h2 id="invite-heading" className="text-xl font-extrabold tracking-tight">
        <span aria-hidden="true" className="me-2">💬</span>
        {s.title}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.sub}</p>
      <p aria-label={s.previewLabel} className="mt-4 rounded-2xl border border-border/70 bg-background/70 p-4 text-sm leading-relaxed text-foreground">
        {s.text}{" "}
        <span dir="ltr" className="font-semibold text-teal-600 dark:text-teal-300">{INVITE_URL}</span>
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button type="button" onClick={copy} aria-live="polite"
          className="wasl-grad wasl-shine flex min-h-12 flex-1 items-center justify-center rounded-full px-5 text-sm font-bold text-white shadow-lg shadow-teal-500/30 transition-transform hover:scale-[1.02] active:scale-95 sm:flex-none">
          {copied ? s.copied : s.copy}
        </button>
        {canShare && (
          <button type="button" onClick={share} className={`${linkCls} flex-1 sm:flex-none`}>
            {s.share}
          </button>
        )}
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-2.5">
        <a href={`https://wa.me/?text=${enc}`} target="_blank" rel="noopener noreferrer" className={linkCls}>{s.whatsapp}</a>
        <a href={`https://t.me/share/url?url=${encUrl}&text=${encText}`} target="_blank" rel="noopener noreferrer" className={linkCls}>{s.telegram}</a>
        <a href={`https://x.com/intent/post?text=${enc}`} target="_blank" rel="noopener noreferrer" className={linkCls}>{s.x}</a>
      </div>
    </section>
  );
}
