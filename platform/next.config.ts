import type { NextConfig } from "next";

// CSP for the marketing/account platform: self + Supabase Auth API +
// images served from this domain (hero/security are rewritten from
// GitHub Pages, so 'self' covers them). 'unsafe-inline' is required by
// Next.js inline bootstrap/theme scripts and inline styles; no eval,
// no framing, no plugins.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  // api.github.com: public Releases API for the real download counter.
  "connect-src 'self' https://*.supabase.co https://api.github.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

// CSP for the Flutter Web app under /web (rewritten from GitHub Pages,
// so its own assets are same-origin). Flutter Web cannot boot under the
// strict policy above; each extra allowance is the narrowest that
// restores boot, and it applies ONLY to /web paths:
// - 'wasm-unsafe-eval': CanvasKit is WebAssembly; compiling it needs
//   this token. It does NOT enable general eval()/new Function().
// - https://www.gstatic.com in script-src/connect-src: the Flutter
//   bootstrap downloads CanvasKit (JS + .wasm) from Google's CDN.
// - blob: workers: Flutter spawns web workers from blob URLs.
// - fonts.googleapis.com (style) + fonts.gstatic.com (font/connect):
//   Flutter's web font fallback for glyphs missing from bundled fonts.
// - wss://*.supabase.co: Supabase Realtime websockets used by the app.
// - media-src blob:/data:: voice notes and call media created locally.
// - img-src https:: avatars/media hosted on Supabase Storage and other
//   HTTPS origins the app legitimately displays.
const webCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://www.gstatic.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://www.gstatic.com https://fonts.googleapis.com https://fonts.gstatic.com",
  "worker-src 'self' blob:",
  "child-src 'self' blob:",
  "media-src 'self' blob: data:",
  "manifest-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const baseHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  ...baseHeaders,
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

// The web app needs camera/microphone for calls and voice notes;
// the marketing pages keep them fully disabled.
const webSecurityHeaders = [
  { key: "Content-Security-Policy", value: webCsp },
  ...baseHeaders,
  {
    key: "Permissions-Policy",
    value: "camera=(self), microphone=(self), geolocation=()",
  },
];

const PAGES = "https://cto-drs.github.io/waslchat";

// The web app also lives at web.waslchat.app, served from the root of
// that host. The Flutter build keeps base href /web/, so on that host
// /web/:path* maps to itself and every other path maps under /web/.
const webHost = [{ type: "host" as const, value: "web.waslchat.app" }];

const nextConfig: NextConfig = {
  async headers() {
    return [
      // Flutter Web gets its scoped policy; everything else stays strict.
      { source: "/web", headers: webSecurityHeaders },
      { source: "/web/:path*", headers: webSecurityHeaders },
      // On web.waslchat.app the app is at the root, so every path there
      // gets the web policy and none gets the strict one (two CSP
      // headers would intersect and block CanvasKit again).
      { source: "/:path*", has: webHost, headers: webSecurityHeaders },
      {
        source: "/((?!web(?:/|$)).*)",
        missing: webHost,
        headers: securityHeaders,
      },
    ];
  },
  async rewrites() {
    return {
      // beforeFiles: on web.waslchat.app the app must win over the
      // platform filesystem routes, including the home page at /.
      beforeFiles: [
        {
          source: "/web/:path*",
          has: webHost,
          destination: `${PAGES}/web/:path*`,
        },
        { source: "/", has: webHost, destination: `${PAGES}/web/` },
        {
          source: "/:path*",
          has: webHost,
          destination: `${PAGES}/web/:path*`,
        },
      ],
      afterFiles: [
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
      ],
    };
  },
};

export default nextConfig;
