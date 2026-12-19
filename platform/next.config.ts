import type { NextConfig } from "next";

// CSP: self + Supabase Auth API + images served from this domain
// (hero/security are rewritten from GitHub Pages, so 'self' covers them).
// 'unsafe-inline' is required by Next.js inline bootstrap/theme scripts
// and inline styles; no eval, no framing, no plugins.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const PAGES = "https://cto-drs.github.io/waslchat";

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async rewrites() {
    return [
      { source: "/hero.jpg", destination: `${PAGES}/hero.jpg` },
      { source: "/security.jpg", destination: `${PAGES}/security.jpg` },
      { source: "/web", destination: `${PAGES}/web/` },
      { source: "/web/:path*", destination: `${PAGES}/web/:path*` },
      { source: "/bots", destination: `${PAGES}/bots/` },
      { source: "/bots/:path*", destination: `${PAGES}/bots/:path*` },
      { source: "/admin", destination: `${PAGES}/admin/` },
      { source: "/admin/:path*", destination: `${PAGES}/admin/:path*` },
      // Full approved privacy text (legacy static page) — the summary
      // page's "full text" button must not loop back to itself.
      { source: "/privacy/full", destination: `${PAGES}/privacy/` },
    ];
  },
};

export default nextConfig;
