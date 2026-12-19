import type { NextConfig } from "next";

const securityHeaders = [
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
    ];
  },
};

export default nextConfig;
