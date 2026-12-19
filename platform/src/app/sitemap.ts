import type { MetadataRoute } from "next";

const BASE = "https://waslchat.app";
// Public, indexable pages only (auth/account pages are noindex).
const PATHS = ["", "/download", "/privacy", "/security", "/developers", "/vision", "/en", "/en/download", "/en/privacy", "/en/security", "/en/developers", "/en/vision"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({
    url: `${BASE}${p || "/"}`,
    changeFrequency: "weekly",
    priority: p === "" || p === "/en" ? 1 : 0.8,
    alternates: {
      languages: {
        ar: `${BASE}${p.replace(/^\/en/, "") || "/"}`,
        en: `${BASE}/en${p.replace(/^\/en/, "")}`,
      },
    },
  }));
}
