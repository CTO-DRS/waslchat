// Lightweight Supabase Auth client (fetch only, no extra dependency).
// Uses the same Supabase project as the app via public env vars.
// Only the anon (publishable) key belongs here — never a service key.
// RLS remains the guard; this client never touches encrypted content.
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(URL_ && ANON);
const SESSION_KEY = "wasl-supabase-session";

export type Session = {
  access_token: string;
  refresh_token?: string;
  expires_at?: number;
  user?: { id: string; email?: string };
};

export function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch { return null; }
}
function saveSession(s: Session | null) {
  try {
    if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    else localStorage.removeItem(SESSION_KEY);
  } catch {}
}

// Capture session tokens returned in the URL hash (OAuth / email links).
export function captureHashSession(): Session | null {
  if (typeof window === "undefined") return null;
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const access = hash.get("access_token");
  if (!access) return loadSession();
  const s: Session = {
    access_token: access,
    refresh_token: hash.get("refresh_token") ?? undefined,
    expires_at: Number(hash.get("expires_at")) || undefined,
  };
  saveSession(s);
  window.history.replaceState(null, "", window.location.pathname + window.location.search);
  return s;
}

async function authFetch(path: string, init: RequestInit = {}, token?: string) {
  if (!supabaseConfigured) throw new Error("not_configured");
  const res = await fetch(`${URL_}/auth/v1${path}`, {
    ...init,
    headers: {
      apikey: ANON as string,
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers ?? {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.msg || data?.error_description || data?.message || `auth_${res.status}`) as Error & { status?: number; code?: string };
    err.status = res.status; err.code = data?.error_code || data?.code;
    throw err;
  }
  return data;
}

export async function signIn(email: string, password: string): Promise<Session> {
  const s = await authFetch("/token?grant_type=password", {
    method: "POST", body: JSON.stringify({ email, password }),
  });
  saveSession(s); return s;
}
export async function signUp(email: string, password: string, redirectTo: string) {
  const res = await authFetch(`/signup?redirect_to=${encodeURIComponent(redirectTo)}`, {
    method: "POST", body: JSON.stringify({ email, password }),
  });
  // With email confirmation off, signup returns a live session.
  if (res?.access_token) saveSession(res);
  return res;
}
export async function recover(email: string, redirectTo: string) {
  return authFetch(`/recover?redirect_to=${encodeURIComponent(redirectTo)}`, {
    method: "POST", body: JSON.stringify({ email }),
  });
}
export async function getUser(token: string) {
  return authFetch("/user", { method: "GET" }, token);
}
export async function signOut(token?: string) {
  try { if (token) await authFetch("/logout", { method: "POST" }, token); } catch {}
  saveSession(null);
}
// Revoke every other session (lost/stolen device) while keeping this one.
// GoTrue scope=others invalidates other refresh tokens server-side; this
// device's stored session is deliberately left untouched.
export async function signOutOtherDevices(token: string) {
  return authFetch("/logout?scope=others", { method: "POST" }, token);
}
// Request an email change. Supabase sends confirmation link(s); the address
// only changes after confirmation, so callers must not claim it changed yet.
export async function changeEmail(token: string, email: string) {
  return authFetch("/user", {
    method: "PUT", body: JSON.stringify({ email }),
  }, token);
}
export function oauthUrl(provider: "google" | "github", redirectTo: string): string {
  return `${URL_}/auth/v1/authorize?provider=${provider}&redirect_to=${encodeURIComponent(redirectTo)}`;
}
export function googleUrl(redirectTo: string): string {
  return oauthUrl("google", redirectTo);
}
export function githubUrl(redirectTo: string): string {
  return oauthUrl("github", redirectTo);
}
// Magic link (email OTP): Supabase emails a sign-in link that returns
// session tokens in the URL hash, captured by captureHashSession().
export async function magicLink(email: string, redirectTo: string) {
  return authFetch(`/otp?redirect_to=${encodeURIComponent(redirectTo)}`, {
    method: "POST",
    body: JSON.stringify({ email, create_user: true }),
  });
}

// --- Session refresh -------------------------------------------------
// Access tokens expire (~1h); use the stored refresh token instead of
// silently signing the user out.
export async function refreshSession(): Promise<Session | null> {
  const s = loadSession();
  if (!s?.refresh_token || !supabaseConfigured) return null;
  try {
    const next = await authFetch("/token?grant_type=refresh_token", {
      method: "POST", body: JSON.stringify({ refresh_token: s.refresh_token }),
    });
    saveSession(next);
    return next as Session;
  } catch {
    saveSession(null);
    return null;
  }
}

// Returns a session whose access token is still valid, refreshing when
// expired or about to expire (60s margin).
export async function validSession(): Promise<Session | null> {
  const s = captureHashSession() ?? loadSession();
  if (!s) return null;
  const now = Math.floor(Date.now() / 1000);
  if (s.expires_at && s.expires_at - now > 60) return s;
  if (s.refresh_token) return (await refreshSession()) ?? s;
  return s;
}

// Update the signed-in user's user_metadata (display name etc.).
// Supabase merges the given keys into the existing metadata.
export async function updateUserMetadata(token: string, data: Record<string, unknown>) {
  return authFetch("/user", {
    method: "PUT", body: JSON.stringify({ data }),
  }, token);
}

// Set a new password with a recovery (or any signed-in) session token.
export async function updatePassword(token: string, password: string) {
  return authFetch("/user", {
    method: "PUT", body: JSON.stringify({ password }),
  }, token);
}

// --- Two-factor authentication (TOTP) --------------------------------
// GoTrue MFA, entirely with the user's own session: no server key, no
// migration. Enrolling alone does not protect sign-in; the caller must
// step an aal1 session up to aal2 (challenge + verify) whenever a
// verified factor exists, which AuthPages does on login and on the
// account page. RLS policies do not require aal2 today, so this guards
// the website surfaces; the app must enforce the same step-up.
export type MfaFactor = {
  id: string;
  factor_type?: string;
  status?: string;
  friendly_name?: string;
};

// The verified TOTP factor, if the account has two-factor on.
export function verifiedTotpFactor(factors: MfaFactor[] | undefined | null): MfaFactor | null {
  return (factors ?? []).find((f) => f.factor_type === "totp" && f.status === "verified") ?? null;
}

// Assurance level claim ("aal1" | "aal2") from the access token payload.
// Display/gating only — the server verifies the signature.
export function sessionAal(accessToken: string): string | null {
  try {
    const payload = accessToken.split(".")[1];
    if (!payload) return null;
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    return (JSON.parse(json)?.aal as string) ?? null;
  } catch { return null; }
}

export async function enrollTotp(token: string) {
  return authFetch("/factors", {
    method: "POST",
    body: JSON.stringify({ factor_type: "totp", friendly_name: "Wasl Chat" }),
  }, token) as Promise<{ id: string; totp?: { qr_code?: string; secret?: string; uri?: string } }>;
}
export async function challengeFactor(token: string, factorId: string) {
  return authFetch(`/factors/${encodeURIComponent(factorId)}/challenge`, {
    method: "POST", body: JSON.stringify({}),
  }, token) as Promise<{ id: string }>;
}
// Verifying returns a fresh aal2 session; persist it like any sign-in.
export async function verifyFactor(token: string, factorId: string, challengeId: string, code: string): Promise<Session> {
  const s = await authFetch(`/factors/${encodeURIComponent(factorId)}/verify`, {
    method: "POST",
    body: JSON.stringify({ challenge_id: challengeId, code }),
  }, token);
  saveSession(s); return s as Session;
}
export async function unenrollFactor(token: string, factorId: string) {
  return authFetch(`/factors/${encodeURIComponent(factorId)}`, { method: "DELETE" }, token);
}

// True when the current URL hash is a password-recovery return.
export function isRecoveryHash(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.hash.replace(/^#/, "")).get("type") === "recovery";
}
