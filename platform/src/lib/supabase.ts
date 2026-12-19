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
    throw new Error(data?.msg || data?.error_description || data?.message || `auth_${res.status}`);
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
  return authFetch(`/signup?redirect_to=${encodeURIComponent(redirectTo)}`, {
    method: "POST", body: JSON.stringify({ email, password }),
  });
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
