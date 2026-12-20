"use client";
import { useEffect, useState, type FormEvent } from "react";
import { SiteChrome, type Locale } from "@/components/SiteChrome";
import {
  supabaseConfigured, signIn, signUp, recover, getUser, signOut,
  googleUrl, githubUrl, magicLink, validSession, updatePassword,
  updateUserMetadata, isRecoveryHash, captureHashSession, signOutOtherDevices,
  changeEmail, verifiedTotpFactor, sessionAal, enrollTotp, challengeFactor,
  verifyFactor, unenrollFactor, type Session, type MfaFactor,
} from "@/lib/supabase";
import { InviteFriends } from "@/components/InviteFriends";

const t = {
  ar: {
    login: "تسجيل الدخول", register: "إنشاء حساب", account: "حسابي",
    sub: "نفس حسابك في تطبيق وصل شات، بلا حسابات منفصلة.",
    email: "البريد الإلكتروني", password: "كلمة المرور",
    signin: "دخول", signup: "إنشاء الحساب", google: "المتابعة عبر Google",
    github: "المتابعة عبر GitHub", or: "أو",
    magic: "الدخول برابط سحري عبر البريد", magicSend: "أرسل رابط الدخول",
    magicSent: "أرسلنا رابط دخول إلى بريدك. افتحه من نفس الجهاز لإتمام الدخول، وتحقق من مجلد الرسائل غير المرغوبة إن لم يصلك.",
    magicNeedEmail: "أدخل بريدك الإلكتروني أولاً لإرسال رابط الدخول.",
    forgot: "نسيت كلمة المرور؟", recoverSent: "أرسلنا رابط استرجاع إلى بريدك إن كان الحساب موجوداً.",
    noAccount: "ليس لديك حساب؟", haveAccount: "لديك حساب؟",
    checkMail: "تم إنشاء حسابك. سجّل الدخول الآن بنفس البريد وكلمة المرور.",
    notConfigured: "الحسابات قيد الإعداد على هذا النشر. جرّب نسخة الويب أو التطبيق حالياً.",
    signedInAs: "مسجّل الدخول بـ", session: "الجلسة نشطة", logout: "تسجيل الخروج",
    web: "فتح نسخة الويب", download: "تحميل التطبيق", loading: "جارٍ التحقق…",
    needLogin: "سجّل الدخول لعرض حسابك.", err: "تعذّر إتمام الطلب. تحقق من البيانات وحاول مجدداً.",
    developer: "المطوّر", devSub: "CTO.DRS — تابع المطوّر وتواصل معه على حساباته الرسمية.",
    whatsapp: "واتساب تجاري", website: "الموقع الرسمي",
    errBadCreds: "البريد أو كلمة المرور غير صحيحة.",
    errRate: "محاولات كثيرة. انتظر قليلاً ثم حاول مجدداً.",
    errNetwork: "تعذّر الاتصال بالخادم. تحقق من اتصالك وحاول مجدداً.",
    errExists: "يوجد حساب بهذا البريد. سجّل الدخول بدلاً من إنشاء حساب.",
    errWeak: "كلمة المرور ضعيفة. استخدم 8 أحرف على الأقل.",
    resetTitle: "تعيين كلمة مرور جديدة",
    resetSub: "اختر كلمة مرور جديدة لحسابك في وصل شات.",
    newPassword: "كلمة المرور الجديدة", confirmPassword: "تأكيد كلمة المرور",
    resetSave: "حفظ كلمة المرور", resetDone: "تم تعيين كلمة المرور. يمكنك الآن استخدام حسابك.",
    resetMismatch: "كلمتا المرور غير متطابقتين.",
    resetExpired: "رابط الاسترجاع منتهٍ أو غير صالح. اطلب رابطاً جديداً من صفحة الدخول.",
    goAccount: "الذهاب إلى حسابي",
    emailPh: "name@example.com", passwordPh: "••••••••",
    displayName: "الاسم الظاهر", displayNamePh: "اسمك الذي يراه الناس",
    saveName: "حفظ الاسم", nameSaved: "تم حفظ الاسم الظاهر ✓",
    nameEmpty: "اكتب اسماً أولاً.",
    memberSince: "عضو منذ", emailConfirmed: "البريد مؤكّد", emailUnconfirmed: "البريد غير مؤكّد بعد",
    signInMethods: "طرق الدخول المرتبطة",
    changePassword: "تغيير كلمة المرور",
    currentPassword: "كلمة المرور الحالية",
    changePasswordHint: "نتحقق من كلمة مرورك الحالية أولاً قبل تعيين الجديدة. إن دخلت عبر Google أو GitHub أو رابط سحري وليس لديك كلمة مرور، استخدم «نسيت كلمة المرور؟» في صفحة الدخول لتعيين واحدة.",
    passwordChanged: "تم تغيير كلمة المرور ✓",
    errCurrentPassword: "كلمة المرور الحالية غير صحيحة، أو لا توجد كلمة مرور لهذا الحساب بعد.",
    exportData: "تصدير بيانات حسابي (JSON)",
    exportHint: "ملف يُنزَّل على جهازك فيه بيانات حسابك الظاهرة هنا فقط — بلا رموز جلسة وبلا محتوى محادثات.",
    accountData: "بيانات حسابي",
    changeEmail: "تغيير البريد الإلكتروني", newEmail: "البريد الجديد",
    changeEmailHint: "سنرسل رابط تأكيد إلى البريد الجديد، ولا يتغيّر بريد حسابك إلا بعد فتح الرابط. إن لم يصلك، تحقق من الرسائل غير المرغوبة.",
    changeEmailSend: "إرسال رابط التأكيد",
    changeEmailSent: "أرسلنا رابط التأكيد. بريدك الحالي يبقى كما هو حتى تؤكّد الجديد من الرابط.",
    errSameEmail: "هذا هو بريدك الحالي أصلاً.",
    sessions: "الجلسات والأجهزة",
    sessionsHint: "إن فقدت جهازاً أو شككت بجلسة غريبة، سجّل الخروج من كل الأجهزة الأخرى. جلستك هنا تبقى نشطة.",
    signOutOthers: "تسجيل الخروج من الأجهزة الأخرى",
    signOutOthersConfirm: "سيُسجَّل الخروج من كل جلساتك الأخرى فوراً. تأكيد؟",
    signOutOthersDone: "تم تسجيل الخروج من الأجهزة الأخرى ✓ جلستك هنا ما زالت نشطة.",
    twoFactor: "التحقق بخطوتين",
    twoFactorHint: "طبقة حماية ثانية: رمز من تطبيق مصادقة (مثل Google Authenticator) يُطلب عند الدخول هنا حتى لو سُرقت كلمة المرور. احفظ سر الإعداد في مكان آمن؛ بدونه وبدون التطبيق قد تفقد الوصول.",
    twoFactorOn: "التحقق بخطوتين مفعّل ✓",
    twoFactorOff: "التحقق بخطوتين غير مفعّل",
    twoFactorEnable: "تفعيل التحقق بخطوتين",
    twoFactorScan: "امسح الرمز بتطبيق المصادقة، أو أدخل السر يدوياً، ثم اكتب الرمز المكوّن من 6 أرقام للتأكيد.",
    twoFactorSecret: "السر اليدوي",
    twoFactorCode: "رمز التحقق (6 أرقام)",
    twoFactorVerify: "تأكيد وتفعيل",
    twoFactorDisable: "إيقاف التحقق بخطوتين",
    twoFactorDisableConfirm: "سيُطلب رمزك فقط هذه المرة الأخيرة؛ بعد الإيقاف يكفي الدخول بكلمة المرور وحدها. تأكيد؟",
    twoFactorEnabled: "تم تفعيل التحقق بخطوتين ✓ سيُطلب الرمز عند دخولك القادم هنا.",
    twoFactorDisabled: "تم إيقاف التحقق بخطوتين.",
    twoFactorStepUp: "أدخل رمز التحقق بخطوتين من تطبيق المصادقة لإتمام الدخول.",
    twoFactorSubmit: "تحقق وأكمل",
    errTwoFactorCode: "الرمز غير صحيح أو منتهٍ. جرّب الرمز الحالي في التطبيق.",
  },
  en: {
    login: "Sign in", register: "Create account", account: "My account",
    sub: "The same account as the Wasl Chat app — no separate accounts.",
    email: "Email", password: "Password",
    signin: "Sign in", signup: "Create account", google: "Continue with Google",
    github: "Continue with GitHub", or: "or",
    magic: "Sign in with a magic email link", magicSend: "Send sign-in link",
    magicSent: "We sent a sign-in link to your email. Open it on this device to finish signing in, and check spam if it does not arrive.",
    magicNeedEmail: "Enter your email first to receive a sign-in link.",
    forgot: "Forgot your password?", recoverSent: "If the account exists, a recovery link was sent to your email.",
    noAccount: "No account yet?", haveAccount: "Already have an account?",
    checkMail: "Your account was created. Sign in now with the same email and password.",
    notConfigured: "Accounts are being set up on this deployment. Use the web app or the app for now.",
    signedInAs: "Signed in as", session: "Session active", logout: "Sign out",
    web: "Open web app", download: "Download the app", loading: "Checking…",
    needLogin: "Sign in to view your account.", err: "Could not complete the request. Check your details and try again.",
    developer: "Developer", devSub: "CTO.DRS — follow and contact the developer on his official accounts.",
    whatsapp: "WhatsApp Business", website: "Official website",
    errBadCreds: "Incorrect email or password.",
    errRate: "Too many attempts. Wait a moment and try again.",
    errNetwork: "Could not reach the server. Check your connection and try again.",
    errExists: "An account with this email already exists. Sign in instead.",
    errWeak: "Weak password. Use at least 8 characters.",
    resetTitle: "Set a new password",
    resetSub: "Choose a new password for your Wasl Chat account.",
    newPassword: "New password", confirmPassword: "Confirm password",
    resetSave: "Save password", resetDone: "Password updated. You can now use your account.",
    resetMismatch: "Passwords do not match.",
    resetExpired: "This recovery link is expired or invalid. Request a new one from the sign-in page.",
    goAccount: "Go to my account",
    emailPh: "name@example.com", passwordPh: "••••••••",
    displayName: "Display name", displayNamePh: "The name people see",
    saveName: "Save name", nameSaved: "Display name saved ✓",
    nameEmpty: "Type a name first.",
    memberSince: "Member since", emailConfirmed: "Email confirmed", emailUnconfirmed: "Email not confirmed yet",
    signInMethods: "Linked sign-in methods",
    changePassword: "Change password",
    currentPassword: "Current password",
    changePasswordHint: "We verify your current password first. If you signed in with Google, GitHub or a magic link and have no password yet, use “Forgot your password?” on the sign-in page to set one.",
    passwordChanged: "Password changed ✓",
    errCurrentPassword: "Current password is incorrect, or this account has no password yet.",
    exportData: "Export my account data (JSON)",
    exportHint: "A file downloaded to your device with the account data shown here only — no session tokens, no chat content.",
    accountData: "My account data",
    changeEmail: "Change email", newEmail: "New email",
    changeEmailHint: "We will send a confirmation link to the new address; your account email only changes after you open it. Check spam if it does not arrive.",
    changeEmailSend: "Send confirmation link",
    changeEmailSent: "Confirmation link sent. Your current email stays until you confirm the new one from the link.",
    errSameEmail: "That is already your current email.",
    sessions: "Sessions and devices",
    sessionsHint: "Lost a device or suspect a strange session? Sign out everywhere else. This session stays active.",
    signOutOthers: "Sign out other devices",
    signOutOthersConfirm: "All your other sessions will be signed out immediately. Continue?",
    signOutOthersDone: "Other devices signed out ✓ This session is still active.",
    twoFactor: "Two-factor authentication",
    twoFactorHint: "A second layer: a code from an authenticator app (such as Google Authenticator) is required when signing in here, even if your password is stolen. Keep the setup secret somewhere safe; without it and the app you could lose access.",
    twoFactorOn: "Two-factor authentication is on ✓",
    twoFactorOff: "Two-factor authentication is off",
    twoFactorEnable: "Enable two-factor authentication",
    twoFactorScan: "Scan the code with your authenticator app, or enter the secret manually, then type the 6-digit code to confirm.",
    twoFactorSecret: "Manual secret",
    twoFactorCode: "Verification code (6 digits)",
    twoFactorVerify: "Confirm and enable",
    twoFactorDisable: "Turn off two-factor authentication",
    twoFactorDisableConfirm: "After turning it off, your password alone will be enough to sign in here. Continue?",
    twoFactorEnabled: "Two-factor authentication enabled ✓ The code will be required at your next sign-in here.",
    twoFactorDisabled: "Two-factor authentication turned off.",
    twoFactorStepUp: "Enter the two-factor code from your authenticator app to finish signing in.",
    twoFactorSubmit: "Verify and continue",
    errTwoFactorCode: "That code is incorrect or expired. Try the current code in the app.",
  },
};

function Shell({ locale, title, children }: { locale: Locale; title: string; children: React.ReactNode }) {
  const s = t[locale];
  return (
    <SiteChrome locale={locale}>
      <main id="main" className="mx-auto w-full max-w-md flex-1 px-4 py-14">
        <div className="wasl-ring rounded-[26px] border border-white/10 bg-background/60 p-6 shadow-[0_24px_60px_-24px_rgba(20,184,166,0.5)] backdrop-blur-xl sm:p-8">
          <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{s.sub}</p>
          {children}
        </div>
      </main>
    </SiteChrome>
  );
}

// Explicit text/placeholder/caret colours in both themes (see globals.css
// for the autofill half of the white-on-white fix).
const inputCls = "mt-1.5 h-12 w-full rounded-2xl border border-border/70 bg-muted/50 px-4 text-base text-foreground caret-teal-500 outline-none transition-all placeholder:text-muted-foreground focus:border-teal-500/60 focus:bg-background focus:shadow-[0_0_0_4px_rgba(20,184,166,0.15)]";
const primaryCls = "wasl-grad wasl-shine flex h-12 w-full items-center justify-center rounded-full text-base font-bold text-white shadow-lg shadow-teal-500/35 transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60";
const ghostCls = "flex h-12 w-full items-center justify-center rounded-full border text-base font-semibold transition-colors hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-300 disabled:opacity-60";

type AuthErr = Error & { status?: number; code?: string };
function authErrorMessage(e: unknown, s: (typeof t)["ar"]): string {
  const err = e as AuthErr;
  const m = (err?.message || "").toLowerCase();
  if (err?.status === 429 || m.includes("rate")) return s.errRate;
  if (m.includes("invalid login") || m.includes("invalid credentials")) return s.errBadCreds;
  if (m.includes("already registered") || m.includes("already exists") || err?.code === "user_already_exists") return s.errExists;
  if (m.includes("password") && (m.includes("weak") || m.includes("short") || m.includes("least"))) return s.errWeak;
  if (e instanceof TypeError || m.includes("fetch") || m.includes("network")) return s.errNetwork;
  return s.err;
}

const providerIconProps = {
  viewBox: "0 0 24 24", "aria-hidden": true, className: "size-5 shrink-0",
};
function GoogleIcon() {
  return (
    <svg {...providerIconProps}>
      <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.2-2.1 3.7-5.1 3.7-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5l-3.9 3C3.3 21.3 7.3 24 12 24Z" />
      <path fill="#FBBC05" d="M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4l-3.9-3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l3.9-3Z" />
      <path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l3.9 3c.9-2.8 3.6-4.9 6.8-4.9Z" />
    </svg>
  );
}
function GitHubIcon() {
  return (
    <svg {...providerIconProps} fill="currentColor">
      <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.1v2.9c0 .4.2.7.8.6a11.5 11.5 0 0 0 7.9-10.9C23.5 5.7 18.3.5 12 .5Z" />
    </svg>
  );
}

function AuthForm({ locale, mode }: { locale: Locale; mode: "login" | "register" }) {
  const s = t[locale]; const base = locale === "ar" ? "" : "/en";
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const [magicOpen, setMagicOpen] = useState(false);
  const [mfa, setMfa] = useState<{ token: string; factorId: string } | null>(null);
  const [mfaCode, setMfaCode] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setMsg("");
    try {
      const redirect = `${window.location.origin}${base}/account`;
      if (mode === "login") {
        const sess = await signIn(email.trim(), password);
        // Two-factor accounts must step up to aal2 before entering.
        const u = (await getUser(sess.access_token)) as { factors?: MfaFactor[] };
        const factor = verifiedTotpFactor(u?.factors);
        if (factor && sessionAal(sess.access_token) !== "aal2") {
          setMfa({ token: sess.access_token, factorId: factor.id });
          setMsg(s.twoFactorStepUp);
          return;
        }
        window.location.href = `${base}/account`;
      } else {
        const res = await signUp(email.trim(), password, redirect);
        if (res?.access_token) {
          // Email confirmation is off: the account is live immediately.
          window.location.href = `${base}/account`;
          return;
        }
        setMsg(s.checkMail);
      }
    } catch (e) { setMsg(authErrorMessage(e, s)); } finally { setBusy(false); }
  }
  async function submitMfa(e: FormEvent) {
    e.preventDefault();
    if (!mfa) return;
    setBusy(true); setMsg("");
    try {
      const ch = await challengeFactor(mfa.token, mfa.factorId);
      await verifyFactor(mfa.token, mfa.factorId, ch.id, mfaCode.trim());
      window.location.href = `${base}/account`;
    } catch { setMsg(s.errTwoFactorCode); }
    finally { setBusy(false); }
  }
  async function forgot() {
    if (!email.trim()) { setMsg(s.email); return; }
    setBusy(true);
    try { await recover(email.trim(), `${window.location.origin}${base}/reset-password`); setMsg(s.recoverSent); }
    catch { setMsg(s.recoverSent); } finally { setBusy(false); }
  }
  async function sendMagic() {
    if (!email.trim()) { setMsg(s.magicNeedEmail); return; }
    setBusy(true); setMsg("");
    try {
      await magicLink(email.trim(), `${window.location.origin}${base}/account`);
      setMsg(s.magicSent);
    } catch (e) { setMsg(authErrorMessage(e, s)); } finally { setBusy(false); }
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
  if (mfa) {
    return (
      <Shell locale={locale} title={s.twoFactor}>
        <form onSubmit={submitMfa} className="mt-6 flex flex-col gap-4">
          <p className="text-sm leading-relaxed text-muted-foreground">{s.twoFactorStepUp}</p>
          <label className="text-sm font-medium">{s.twoFactorCode}
            <input type="text" required inputMode="numeric" autoComplete="one-time-code" dir="ltr"
              pattern="[0-9]{6}" maxLength={6} placeholder="123456"
              value={mfaCode} onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ""))} className={inputCls} />
          </label>
          {msg && <p role="status" className="rounded-2xl border border-teal-500/30 bg-teal-500/10 p-3 text-sm">{msg}</p>}
          <button type="submit" disabled={busy} className={primaryCls}>{s.twoFactorSubmit}</button>
        </form>
      </Shell>
    );
  }
  return (
    <Shell locale={locale} title={mode === "login" ? s.login : s.register}>
      <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
        <label className="text-sm font-medium">{s.email}
          <input type="email" required autoComplete="email" dir="ltr" placeholder={s.emailPh} value={email}
            onChange={(e) => setEmail(e.target.value)} className={inputCls} />
        </label>
        <label className="text-sm font-medium">{s.password}
          <input type="password" required placeholder={s.passwordPh} minLength={mode === "register" ? 8 : 6}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
        </label>
        {msg && <p role="status" className="rounded-2xl border border-teal-500/30 bg-teal-500/10 p-3 text-sm">{msg}</p>}
        <button type="submit" disabled={busy} className={primaryCls}>{mode === "login" ? s.signin : s.signup}</button>
        <div className="flex items-center gap-3 text-xs text-muted-foreground" aria-hidden>
          <span className="h-px flex-1 bg-border/70" />{s.or}<span className="h-px flex-1 bg-border/70" />
        </div>
        <button type="button" disabled={busy} className={`${ghostCls} gap-2.5`}
          onClick={() => { window.location.href = googleUrl(`${window.location.origin}${base}/account`); }}>
          <GoogleIcon />{s.google}
        </button>
        <button type="button" disabled={busy} className={`${ghostCls} gap-2.5`}
          onClick={() => { window.location.href = githubUrl(`${window.location.origin}${base}/account`); }}>
          <GitHubIcon />{s.github}
        </button>
        {!magicOpen ? (
          <button type="button" disabled={busy} aria-expanded={false}
            onClick={() => setMagicOpen(true)}
            className="min-h-12 text-sm font-semibold text-teal-600 underline-offset-4 hover:underline dark:text-teal-300">
            {s.magic}
          </button>
        ) : (
          <div className="rounded-2xl border border-teal-500/30 bg-teal-500/5 p-4">
            <p className="text-sm font-semibold">{s.magic}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.magicNeedEmail}</p>
            <button type="button" disabled={busy} onClick={sendMagic}
              className={`${primaryCls} mt-3`}>
              {s.magicSend}
            </button>
          </div>
        )}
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

export function ResetPasswordPage({ locale }: { locale: Locale }) {
  const s = t[locale]; const base = locale === "ar" ? "" : "/en";
  const [pw, setPw] = useState(""); const [pw2, setPw2] = useState("");
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState<"loading" | "ok" | "expired">("loading");
  const [done, setDone] = useState(false);
  const [token, setToken] = useState("");

  useEffect(() => {
    (async () => {
      const recovery = isRecoveryHash();
      const sess = captureHashSession() ?? (await validSession());
      if (sess?.access_token && (recovery || sess)) {
        setToken(sess.access_token); setReady("ok");
      } else setReady("expired");
    })();
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault(); setMsg("");
    if (pw !== pw2) { setMsg(s.resetMismatch); return; }
    setBusy(true);
    try {
      await updatePassword(token, pw);
      setDone(true); setMsg(s.resetDone);
    } catch (err) { setMsg(authErrorMessage(err, s)); }
    finally { setBusy(false); }
  }

  return (
    <SiteChrome locale={locale}>
      <main id="main" className="mx-auto w-full max-w-md flex-1 px-4 py-14">
        <div className="wasl-ring rounded-[26px] border border-white/10 bg-background/60 p-6 shadow-[0_24px_60px_-24px_rgba(20,184,166,0.5)] backdrop-blur-xl sm:p-8">
          <h1 className="text-3xl font-extrabold tracking-tight">{s.resetTitle}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{s.resetSub}</p>
          {ready === "loading" && <p className="mt-6 text-sm text-muted-foreground">{s.loading}</p>}
          {ready === "expired" && (
            <>
              <p className="mt-6 rounded-2xl border border-teal-500/30 bg-teal-500/10 p-4 text-sm">{s.resetExpired}</p>
              <a href={`${base}/login`} className={`${primaryCls} mt-4`}>{s.login}</a>
            </>
          )}
          {ready === "ok" && !done && (
            <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
              <label className="text-sm font-medium">{s.newPassword}
                <input type="password" required minLength={8} autoComplete="new-password" placeholder={s.passwordPh}
                  value={pw} onChange={(e) => setPw(e.target.value)} className={inputCls} />
              </label>
              <label className="text-sm font-medium">{s.confirmPassword}
                <input type="password" required minLength={8} autoComplete="new-password" placeholder={s.passwordPh}
                  value={pw2} onChange={(e) => setPw2(e.target.value)} className={inputCls} />
              </label>
              {msg && <p role="status" className="rounded-2xl border border-teal-500/30 bg-teal-500/10 p-3 text-sm">{msg}</p>}
              <button type="submit" disabled={busy} className={primaryCls}>{s.resetSave}</button>
            </form>
          )}
          {done && (
            <>
              <p role="status" className="mt-6 rounded-2xl border border-teal-500/30 bg-teal-500/10 p-4 text-sm">{msg}</p>
              <a href={`${base}/account`} className={`${primaryCls} mt-4`}>{s.goAccount}</a>
            </>
          )}
        </div>
      </main>
    </SiteChrome>
  );
}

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

type AccountUser = {
  id?: string; email?: string; phone?: string;
  created_at?: string; last_sign_in_at?: string;
  email_confirmed_at?: string | null;
  user_metadata?: Record<string, unknown>;
  app_metadata?: { provider?: string; providers?: string[] };
  identities?: { provider?: string; created_at?: string; last_sign_in_at?: string }[];
  factors?: MfaFactor[];
};

export function AccountPage({ locale }: { locale: Locale }) {
  const s = t[locale]; const base = locale === "ar" ? "" : "/en";
  const [state, setState] = useState<"loading" | "in" | "out" | "mfa">("loading");
  const [mfaFactorId, setMfaFactorId] = useState(""); const [mfaCode, setMfaCode] = useState("");
  const [mfaMsg, setMfaMsg] = useState(""); const [mfaBusy, setMfaBusy] = useState(false);
  const [enroll, setEnroll] = useState<{ id: string; qr?: string; secret?: string } | null>(null);
  const [enrollCode, setEnrollCode] = useState("");
  const [tfMsg, setTfMsg] = useState(""); const [tfBusy, setTfBusy] = useState(false);
  const [email, setEmail] = useState(""); const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<AccountUser | null>(null);
  const [name, setName] = useState("");
  const [nameMsg, setNameMsg] = useState(""); const [nameBusy, setNameBusy] = useState(false);
  const [curPw, setCurPw] = useState(""); const [newPw, setNewPw] = useState(""); const [newPw2, setNewPw2] = useState("");
  const [pwMsg, setPwMsg] = useState(""); const [pwBusy, setPwBusy] = useState(false);
  const [newEmail, setNewEmail] = useState(""); const [emailMsg, setEmailMsg] = useState(""); const [emailBusy, setEmailBusy] = useState(false);
  const [sessMsg, setSessMsg] = useState(""); const [sessBusy, setSessBusy] = useState(false);

  useEffect(() => {
    (async () => {
      const sess = await validSession();
      if (!sess || !supabaseConfigured) { setState("out"); return; }
      try {
        const u = (await getUser(sess.access_token)) as AccountUser;
        setUser(u);
        setEmail(u?.email ?? sess.user?.email ?? "");
        const meta = u?.user_metadata ?? {};
        setName(String(meta.display_name ?? meta.full_name ?? meta.name ?? ""));
        setSession(sess);
        // OAuth / magic-link returns are aal1 too: gate the account page
        // behind the code whenever two-factor is on.
        const factor = verifiedTotpFactor(u?.factors);
        if (factor && sessionAal(sess.access_token) !== "aal2") {
          setMfaFactorId(factor.id); setState("mfa");
        } else setState("in");
      } catch { setState("out"); }
    })();
  }, []);

  async function saveName(e: FormEvent) {
    e.preventDefault(); setNameMsg("");
    const value = name.trim();
    if (!value) { setNameMsg(s.nameEmpty); return; }
    if (!session) return;
    setNameBusy(true);
    try {
      // Both common keys, so the app and OAuth-created profiles agree.
      const updated = (await updateUserMetadata(session.access_token, {
        display_name: value, full_name: value,
      })) as AccountUser;
      setUser(updated); setNameMsg(s.nameSaved);
    } catch (err) { setNameMsg(authErrorMessage(err, s)); }
    finally { setNameBusy(false); }
  }

  async function changePassword(e: FormEvent) {
    e.preventDefault(); setPwMsg("");
    if (newPw !== newPw2) { setPwMsg(s.resetMismatch); return; }
    setPwBusy(true);
    try {
      // Re-verify the current password first: a stolen session alone must
      // not be enough to lock the owner out. signIn also refreshes the
      // stored session with the fresh token we then use for the update.
      let fresh: Session;
      try {
        fresh = await signIn(email.trim(), curPw);
      } catch {
        setPwMsg(s.errCurrentPassword); return;
      }
      await updatePassword(fresh.access_token, newPw);
      setSession(fresh);
      setCurPw(""); setNewPw(""); setNewPw2("");
      setPwMsg(s.passwordChanged);
    } catch (err) { setPwMsg(authErrorMessage(err, s)); }
    finally { setPwBusy(false); }
  }

  async function submitChangeEmail(e: FormEvent) {
    e.preventDefault(); setEmailMsg("");
    const value = newEmail.trim().toLowerCase();
    if (!session) return;
    if (value === email.trim().toLowerCase()) { setEmailMsg(s.errSameEmail); return; }
    setEmailBusy(true);
    try {
      await changeEmail(session.access_token, value);
      setNewEmail(""); setEmailMsg(s.changeEmailSent);
    } catch (err) { setEmailMsg(authErrorMessage(err, s)); }
    finally { setEmailBusy(false); }
  }

  async function submitSignOutOthers() {
    setSessMsg("");
    if (!session) return;
    if (!window.confirm(s.signOutOthersConfirm)) return;
    setSessBusy(true);
    try {
      await signOutOtherDevices(session.access_token);
      setSessMsg(s.signOutOthersDone);
    } catch (err) { setSessMsg(authErrorMessage(err, s)); }
    finally { setSessBusy(false); }
  }

  async function submitMfaGate(e: FormEvent) {
    e.preventDefault();
    if (!session || !mfaFactorId) return;
    setMfaBusy(true); setMfaMsg("");
    try {
      const ch = await challengeFactor(session.access_token, mfaFactorId);
      const fresh = await verifyFactor(session.access_token, mfaFactorId, ch.id, mfaCode.trim());
      setSession(fresh); setMfaCode(""); setState("in");
    } catch { setMfaMsg(s.errTwoFactorCode); }
    finally { setMfaBusy(false); }
  }

  async function startEnroll() {
    if (!session) return;
    setTfBusy(true); setTfMsg("");
    try {
      const res = await enrollTotp(session.access_token);
      setEnroll({ id: res.id, qr: res.totp?.qr_code, secret: res.totp?.secret });
    } catch (err) { setTfMsg(authErrorMessage(err, s)); }
    finally { setTfBusy(false); }
  }

  async function confirmEnroll(e: FormEvent) {
    e.preventDefault();
    if (!session || !enroll) return;
    setTfBusy(true); setTfMsg("");
    try {
      const ch = await challengeFactor(session.access_token, enroll.id);
      const fresh = await verifyFactor(session.access_token, enroll.id, ch.id, enrollCode.trim());
      setSession(fresh);
      const u = (await getUser(fresh.access_token)) as AccountUser;
      setUser(u); setEnroll(null); setEnrollCode("");
      setTfMsg(s.twoFactorEnabled);
    } catch { setTfMsg(s.errTwoFactorCode); }
    finally { setTfBusy(false); }
  }

  async function disableTwoFactor() {
    const factor = verifiedTotpFactor(user?.factors);
    if (!session || !factor) return;
    if (!window.confirm(s.twoFactorDisableConfirm)) return;
    setTfBusy(true); setTfMsg("");
    try {
      await unenrollFactor(session.access_token, factor.id);
      const u = (await getUser(session.access_token)) as AccountUser;
      setUser(u); setTfMsg(s.twoFactorDisabled);
    } catch (err) { setTfMsg(authErrorMessage(err, s)); }
    finally { setTfBusy(false); }
  }

  function exportData() {
    if (!user) return;
    // Only what this page can already see about the account. No session
    // tokens, no chat content (that never passes through this client).
    const payload = {
      exported_at: new Date().toISOString(),
      account: {
        id: user.id ?? null,
        email: user.email ?? email ?? null,
        phone: user.phone || null,
        created_at: user.created_at ?? null,
        last_sign_in_at: user.last_sign_in_at ?? null,
        email_confirmed_at: user.email_confirmed_at ?? null,
        display_name: name.trim() || null,
        user_metadata: user.user_metadata ?? {},
        providers: user.app_metadata?.providers ?? (user.app_metadata?.provider ? [user.app_metadata.provider] : []),
        identities: (user.identities ?? []).map((i) => ({
          provider: i.provider ?? null,
          created_at: i.created_at ?? null,
          last_sign_in_at: i.last_sign_in_at ?? null,
        })),
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "waslchat-account.json";
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  }

  const providers = user?.app_metadata?.providers
    ?? (user?.app_metadata?.provider ? [user.app_metadata.provider] : []);
  const memberSince = user?.created_at
    ? new Intl.DateTimeFormat(locale === "ar" ? "ar" : "en", { dateStyle: "medium" }).format(new Date(user.created_at))
    : "";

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
      {state === "mfa" && (
        <form onSubmit={submitMfaGate} className="mt-6 flex flex-col gap-4">
          <p className="text-sm leading-relaxed text-muted-foreground">{s.twoFactorStepUp}</p>
          <label className="text-sm font-medium">{s.twoFactorCode}
            <input type="text" required inputMode="numeric" autoComplete="one-time-code" dir="ltr"
              pattern="[0-9]{6}" maxLength={6} placeholder="123456"
              value={mfaCode} onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ""))} className={inputCls} />
          </label>
          {mfaMsg && <p role="status" className="rounded-2xl border border-teal-500/30 bg-teal-500/10 p-3 text-sm">{mfaMsg}</p>}
          <button type="submit" disabled={mfaBusy} className={primaryCls}>{s.twoFactorSubmit}</button>
          <button type="button" className={ghostCls}
            onClick={async () => { await signOut(session?.access_token); window.location.href = `${base}/login`; }}>
            {s.logout}
          </button>
        </form>
      )}
      {state === "in" && (
        <div className="mt-6 flex flex-col gap-4">
          <div className="rounded-2xl border border-teal-500/30 bg-teal-500/10 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{s.signedInAs}</p>
            {name.trim() && <p className="mt-1 text-lg font-extrabold">{name.trim()}</p>}
            <p dir="ltr" className="mt-1 break-all text-base font-bold">{email}</p>
            <p className="mt-2 inline-flex items-center gap-2 text-sm text-teal-700 dark:text-teal-300">
              <span aria-hidden className="wasl-live-dot size-2 rounded-full bg-teal-400" />{s.session}
            </p>
            <dl className="mt-3 space-y-1.5 border-t border-teal-500/20 pt-3 text-sm">
              {memberSince && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">{s.memberSince}</dt>
                  <dd className="font-semibold">{memberSince}</dd>
                </div>
              )}
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">{user?.email_confirmed_at ? s.emailConfirmed : s.emailUnconfirmed}</dt>
                <dd aria-hidden="true" className="font-semibold">{user?.email_confirmed_at ? "✓" : "—"}</dd>
              </div>
              {providers.length > 0 && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">{s.signInMethods}</dt>
                  <dd dir="ltr" className="font-semibold">{providers.join(" · ")}</dd>
                </div>
              )}
            </dl>
          </div>

          <form onSubmit={saveName} className="rounded-2xl border border-border/70 bg-muted/30 p-4">
            <label className="text-sm font-medium">{s.displayName}
              <input type="text" autoComplete="name" maxLength={80} placeholder={s.displayNamePh}
                value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
            </label>
            {nameMsg && <p role="status" className="mt-3 rounded-2xl border border-teal-500/30 bg-teal-500/10 p-3 text-sm">{nameMsg}</p>}
            <button type="submit" disabled={nameBusy} className={`${primaryCls} mt-3`}>{s.saveName}</button>
          </form>

          <form onSubmit={changePassword} className="rounded-2xl border border-border/70 bg-muted/30 p-4">
            <h2 className="text-base font-extrabold">{s.changePassword}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.changePasswordHint}</p>
            <label className="mt-3 block text-sm font-medium">{s.currentPassword}
              <input type="password" required autoComplete="current-password" placeholder={s.passwordPh}
                value={curPw} onChange={(e) => setCurPw(e.target.value)} className={inputCls} />
            </label>
            <label className="mt-3 block text-sm font-medium">{s.newPassword}
              <input type="password" required minLength={8} autoComplete="new-password" placeholder={s.passwordPh}
                value={newPw} onChange={(e) => setNewPw(e.target.value)} className={inputCls} />
            </label>
            <label className="mt-3 block text-sm font-medium">{s.confirmPassword}
              <input type="password" required minLength={8} autoComplete="new-password" placeholder={s.passwordPh}
                value={newPw2} onChange={(e) => setNewPw2(e.target.value)} className={inputCls} />
            </label>
            {pwMsg && <p role="status" className="mt-3 rounded-2xl border border-teal-500/30 bg-teal-500/10 p-3 text-sm">{pwMsg}</p>}
            <button type="submit" disabled={pwBusy} className={`${primaryCls} mt-3`}>{s.changePassword}</button>
          </form>

          <form onSubmit={submitChangeEmail} className="rounded-2xl border border-border/70 bg-muted/30 p-4">
            <h2 className="text-base font-extrabold">{s.changeEmail}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.changeEmailHint}</p>
            <label className="mt-3 block text-sm font-medium">{s.newEmail}
              <input type="email" required autoComplete="email" dir="ltr" placeholder={s.emailPh}
                value={newEmail} onChange={(e) => setNewEmail(e.target.value)} className={inputCls} />
            </label>
            {emailMsg && <p role="status" className="mt-3 rounded-2xl border border-teal-500/30 bg-teal-500/10 p-3 text-sm">{emailMsg}</p>}
            <button type="submit" disabled={emailBusy} className={`${primaryCls} mt-3`}>{s.changeEmailSend}</button>
          </form>

          <div className="rounded-2xl border border-border/70 bg-muted/30 p-4">
            <h2 className="text-base font-extrabold">{s.sessions}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.sessionsHint}</p>
            {sessMsg && <p role="status" className="mt-3 rounded-2xl border border-teal-500/30 bg-teal-500/10 p-3 text-sm">{sessMsg}</p>}
            <button type="button" disabled={sessBusy} onClick={submitSignOutOthers} className={`${ghostCls} mt-3`}>{s.signOutOthers}</button>
          </div>

          <div className="rounded-2xl border border-border/70 bg-muted/30 p-4">
            <h2 className="text-base font-extrabold">{s.twoFactor}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.twoFactorHint}</p>
            <p className="mt-2 text-sm font-semibold">
              {verifiedTotpFactor(user?.factors) ? s.twoFactorOn : s.twoFactorOff}
            </p>
            {tfMsg && <p role="status" className="mt-3 rounded-2xl border border-teal-500/30 bg-teal-500/10 p-3 text-sm">{tfMsg}</p>}
            {!verifiedTotpFactor(user?.factors) && !enroll && (
              <button type="button" disabled={tfBusy} onClick={startEnroll} className={`${primaryCls} mt-3`}>{s.twoFactorEnable}</button>
            )}
            {enroll && (
              <form onSubmit={confirmEnroll} className="mt-3 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-muted-foreground">{s.twoFactorScan}</p>
                {enroll.qr && (
                  // GoTrue returns the QR as an SVG data URI (CSP allows data: images).
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={enroll.qr} alt={s.twoFactor} width={192} height={192}
                    className="mx-auto rounded-2xl bg-white p-2" />
                )}
                {enroll.secret && (
                  <p className="break-all rounded-2xl border border-teal-500/30 bg-teal-500/5 p-3 text-sm">
                    <span className="font-semibold">{s.twoFactorSecret}: </span>
                    <span dir="ltr" className="font-mono">{enroll.secret}</span>
                  </p>
                )}
                <label className="text-sm font-medium">{s.twoFactorCode}
                  <input type="text" required inputMode="numeric" autoComplete="one-time-code" dir="ltr"
                    pattern="[0-9]{6}" maxLength={6} placeholder="123456"
                    value={enrollCode} onChange={(e) => setEnrollCode(e.target.value.replace(/\D/g, ""))} className={inputCls} />
                </label>
                <button type="submit" disabled={tfBusy} className={primaryCls}>{s.twoFactorVerify}</button>
              </form>
            )}
            {verifiedTotpFactor(user?.factors) && (
              <button type="button" disabled={tfBusy} onClick={disableTwoFactor} className={`${ghostCls} mt-3`}>{s.twoFactorDisable}</button>
            )}
          </div>

          <div className="rounded-2xl border border-border/70 bg-muted/30 p-4">
            <h2 className="text-base font-extrabold">{s.accountData}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.exportHint}</p>
            <button type="button" onClick={exportData} className={`${ghostCls} mt-3`}>{s.exportData}</button>
          </div>

          <a href="/web" className={primaryCls}>{s.web}</a>
          <a href={`${base}/download`} className={ghostCls}>{s.download}</a>
          <button type="button" className={ghostCls}
            onClick={async () => { await signOut(session?.access_token); window.location.href = `${base}/login`; }}>
            {s.logout}
          </button>
        </div>
      )}
      <InviteFriends locale={locale} className="mt-8" />
      <DeveloperSection locale={locale} />
    </Shell>
  );
}
