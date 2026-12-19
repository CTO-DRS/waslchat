"use client";
import { useEffect, useState, type FormEvent } from "react";
import { SiteChrome, type Locale } from "@/components/SiteChrome";
import {
  supabaseConfigured, signIn, signUp, recover, getUser, signOut,
  googleUrl, captureHashSession, loadSession, type Session,
} from "@/lib/supabase";

const t = {
  ar: {
    login: "تسجيل الدخول", register: "إنشاء حساب", account: "حسابي",
    sub: "نفس حسابك في تطبيق وصل شات، بلا حسابات منفصلة.",
    email: "البريد الإلكتروني", password: "كلمة المرور",
    signin: "دخول", signup: "إنشاء الحساب", google: "المتابعة عبر Google",
    forgot: "نسيت كلمة المرور؟", recoverSent: "أرسلنا رابط استرجاع إلى بريدك إن كان الحساب موجوداً.",
    noAccount: "ليس لديك حساب؟", haveAccount: "لديك حساب؟",
    checkMail: "تحقق من بريدك لتأكيد الحساب، ثم سجّل الدخول.",
    notConfigured: "الحسابات قيد الإعداد على هذا النشر. جرّب نسخة الويب أو التطبيق حالياً.",
    signedInAs: "مسجّل الدخول بـ", session: "الجلسة نشطة", logout: "تسجيل الخروج",
    web: "فتح نسخة الويب", download: "تحميل التطبيق", loading: "جارٍ التحقق…",
    needLogin: "سجّل الدخول لعرض حسابك.", err: "تعذّر إتمام الطلب. تحقق من البيانات وحاول مجدداً.",
    developer: "المطوّر", devSub: "CTO.DRS — تابع المطوّر وتواصل معه على حساباته الرسمية.",
    whatsapp: "واتساب تجاري", website: "الموقع الرسمي",
  },
  en: {
    login: "Sign in", register: "Create account", account: "My account",
    sub: "The same account as the Wasl Chat app — no separate accounts.",
    email: "Email", password: "Password",
    signin: "Sign in", signup: "Create account", google: "Continue with Google",
    forgot: "Forgot your password?", recoverSent: "If the account exists, a recovery link was sent to your email.",
    noAccount: "No account yet?", haveAccount: "Already have an account?",
    checkMail: "Check your email to confirm the account, then sign in.",
    notConfigured: "Accounts are being set up on this deployment. Use the web app or the app for now.",
    signedInAs: "Signed in as", session: "Session active", logout: "Sign out",
    web: "Open web app", download: "Download the app", loading: "Checking…",
    needLogin: "Sign in to view your account.", err: "Could not complete the request. Check your details and try again.",
    developer: "Developer", devSub: "CTO.DRS — follow and contact the developer on his official accounts.",
    whatsapp: "WhatsApp Business", website: "Official website",
  },
};

function Shell({ locale, title, children }: { locale: Locale; title: string; children: React.ReactNode }) {
  const s = t[locale];
  return (
    <SiteChrome locale={locale}>
      <main className="mx-auto w-full max-w-md flex-1 px-4 py-14">
        <div className="wasl-ring rounded-[26px] border border-white/10 bg-background/60 p-6 shadow-[0_24px_60px_-24px_rgba(20,184,166,0.5)] backdrop-blur-xl sm:p-8">
          <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{s.sub}</p>
          {children}
        </div>
      </main>
    </SiteChrome>
  );
}

const inputCls = "mt-1.5 h-12 w-full rounded-2xl border border-border/70 bg-muted/50 px-4 text-base outline-none transition-all focus:border-teal-500/60 focus:bg-background focus:shadow-[0_0_0_4px_rgba(20,184,166,0.15)]";
const primaryCls = "wasl-grad wasl-shine flex h-12 w-full items-center justify-center rounded-full text-base font-bold text-white shadow-lg shadow-teal-500/35 transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60";
const ghostCls = "flex h-12 w-full items-center justify-center rounded-full border text-base font-semibold transition-colors hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-300 disabled:opacity-60";

function AuthForm({ locale, mode }: { locale: Locale; mode: "login" | "register" }) {
  const s = t[locale]; const base = locale === "ar" ? "" : "/en";
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setMsg("");
    try {
      const redirect = `${window.location.origin}${base}/account`;
      if (mode === "login") {
        await signIn(email.trim(), password);
        window.location.href = `${base}/account`;
      } else {
        await signUp(email.trim(), password, redirect);
        setMsg(s.checkMail);
      }
    } catch { setMsg(s.err); } finally { setBusy(false); }
  }
  async function forgot() {
    if (!email.trim()) { setMsg(s.email); return; }
    setBusy(true);
    try { await recover(email.trim(), `${window.location.origin}${base}/login`); setMsg(s.recoverSent); }
    catch { setMsg(s.recoverSent); } finally { setBusy(false); }
  }

  if (!supabaseConfigured) {
    return (
      <Shell locale={locale} title={mode === "login" ? s.login : s.register}>
        <p className="mt-6 rounded-2xl border border-teal-500/30 bg-teal-500/10 p-4 text-sm">{s.notConfigured}</p>
        <a href="/web" className={`${primaryCls} mt-4`}>{s.web}</a>
        <a href={`${base}/download`} className={`${ghostCls} mt-3`}>{s.download}</a>
      </Shell>
    );
  }
  return (
    <Shell locale={locale} title={mode === "login" ? s.login : s.register}>
      <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
        <label className="text-sm font-medium">{s.email}
          <input type="email" required autoComplete="email" dir="ltr" value={email}
            onChange={(e) => setEmail(e.target.value)} className={inputCls} />
        </label>
        <label className="text-sm font-medium">{s.password}
          <input type="password" required minLength={6}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
        </label>
        {msg && <p role="status" className="rounded-2xl border border-teal-500/30 bg-teal-500/10 p-3 text-sm">{msg}</p>}
        <button type="submit" disabled={busy} className={primaryCls}>{mode === "login" ? s.signin : s.signup}</button>
        <button type="button" disabled={busy} className={ghostCls}
          onClick={() => { window.location.href = googleUrl(`${window.location.origin}${base}/account`); }}>
          {s.google}
        </button>
        {mode === "login" && (
          <button type="button" onClick={forgot} className="min-h-12 text-sm font-medium text-teal-600 underline-offset-4 hover:underline dark:text-teal-300">{s.forgot}</button>
        )}
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        {mode === "login" ? s.noAccount : s.haveAccount}{" "}
        <a href={`${base}/${mode === "login" ? "register" : "login"}`}
          className="font-semibold text-teal-600 underline-offset-4 hover:underline dark:text-teal-300">
          {mode === "login" ? s.register : s.login}
        </a>
      </p>
    </Shell>
  );
}

export function LoginPage({ locale }: { locale: Locale }) { return <AuthForm locale={locale} mode="login" />; }
export function RegisterPage({ locale }: { locale: Locale }) { return <AuthForm locale={locale} mode="register" />; }

const devIconProps = {
  viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8,
  strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
  "aria-hidden": true, className: "size-6 shrink-0",
};

function DeveloperSection({ locale }: { locale: Locale }) {
  const s = t[locale];
  const links = [
    { name: "TikTok", handle: "@cto.drs", href: "https://www.tiktok.com/@cto.drs",
      icon: <svg {...devIconProps}><path d="M9 12a4 4 0 1 0 4 4V4c.6 2.5 2.4 4.4 5 5" /></svg> },
    { name: "X", handle: "@cto_drs", href: "https://x.com/cto_drs",
      icon: <svg {...devIconProps}><path d="M4 4l16 16M20 4L4 20" /></svg> },
    { name: s.whatsapp, handle: "CTO.DRS", href: "https://wa.me/message/MVTVWPOPFOVFF1",
      icon: <svg {...devIconProps}><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z" /><path d="M9 9.5c.5 2.5 3 5 5.5 5.5l1-1.5 2.5 1c-.3 1.5-1.3 2.3-2.8 2C10.5 15.8 8.2 13.5 7.5 8.8c-.3-1.5.5-2.5 2-2.8l1 2.5L9 9.5Z" /></svg> },
    { name: "Telegram", handle: "@CTO_DRS", href: "https://t.me/CTO_DRS",
      icon: <svg {...devIconProps}><path d="M21 3L3 10.5l6.5 2.5L12 20l3-4.5L19.5 19 21 3Z" /><path d="M9.5 13L21 3" /></svg> },
    { name: "Instagram", handle: "@cto.drs", href: "https://www.instagram.com/cto.drs",
      icon: <svg {...devIconProps}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" /></svg> },
    { name: "YouTube", handle: "@cto-drs", href: "https://youtube.com/@cto-drs",
      icon: <svg {...devIconProps}><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="M10 9.5v5l4.5-2.5L10 9.5Z" fill="currentColor" stroke="none" /></svg> },
    { name: "GitHub", handle: "CTO-DRS", href: "https://github.com/CTO-DRS",
      icon: <svg {...devIconProps}><circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="8" r="2.5" /><path d="M6 8.5v7M18 10.5c0 4-5 3.5-8.5 5" /></svg> },
    { name: s.website, handle: "cto-drs.com", href: "https://cto-drs.com",
      icon: <svg {...devIconProps}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" /></svg> },
  ];
  return (
    <section aria-labelledby="developer-heading" className="mt-8 border-t border-teal-500/20 pt-6">
      <h2 id="developer-heading" className="text-xl font-extrabold tracking-tight">{s.developer}</h2>
      <p className="mt-1.5 text-sm text-muted-foreground">{s.devSub}</p>
      <ul className="mt-4 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noopener noreferrer"
              className="flex min-h-12 items-center gap-3 rounded-2xl border border-teal-500/25 bg-teal-500/5 px-3.5 py-2.5 text-teal-700 transition-all hover:border-teal-500/60 hover:bg-teal-500/10 hover:shadow-[0_10px_30px_-14px_rgba(20,184,166,0.7)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/30 active:scale-[0.98] dark:text-teal-300">
              {l.icon}
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-foreground">{l.name}</span>
                <span dir="ltr" className="block truncate text-xs text-muted-foreground">{l.handle}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AccountPage({ locale }: { locale: Locale }) {
  const s = t[locale]; const base = locale === "ar" ? "" : "/en";
  const [state, setState] = useState<"loading" | "in" | "out">("loading");
  const [email, setEmail] = useState(""); const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    (async () => {
      const sess = captureHashSession() ?? loadSession();
      if (!sess || !supabaseConfigured) { setState("out"); return; }
      try {
        const user = await getUser(sess.access_token);
        setEmail(user?.email ?? sess.user?.email ?? "");
        setSession(sess); setState("in");
      } catch { setState("out"); }
    })();
  }, []);

  return (
    <Shell locale={locale} title={s.account}>
      {state === "loading" && <p className="mt-6 text-sm text-muted-foreground">{s.loading}</p>}
      {state === "out" && (
        <>
          <p className="mt-6 text-sm text-muted-foreground">{supabaseConfigured ? s.needLogin : s.notConfigured}</p>
          <a href={`${base}/login`} className={`${primaryCls} mt-4`}>{s.login}</a>
          <a href={`${base}/register`} className={`${ghostCls} mt-3`}>{s.register}</a>
        </>
      )}
      {state === "in" && (
        <div className="mt-6 flex flex-col gap-4">
          <div className="rounded-2xl border border-teal-500/30 bg-teal-500/10 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{s.signedInAs}</p>
            <p dir="ltr" className="mt-1 break-all text-base font-bold">{email}</p>
            <p className="mt-2 inline-flex items-center gap-2 text-sm text-teal-700 dark:text-teal-300">
              <span aria-hidden className="wasl-live-dot size-2 rounded-full bg-teal-400" />{s.session}
            </p>
          </div>
          <a href="/web" className={primaryCls}>{s.web}</a>
          <a href={`${base}/download`} className={ghostCls}>{s.download}</a>
          <button type="button" className={ghostCls}
            onClick={async () => { await signOut(session?.access_token); window.location.href = `${base}/login`; }}>
            {s.logout}
          </button>
        </div>
      )}
      <DeveloperSection locale={locale} />
    </Shell>
  );
}
