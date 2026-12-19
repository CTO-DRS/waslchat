import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/account", "/login", "/register", "/reset-password",
        "/en/account", "/en/login", "/en/register", "/en/reset-password",
        "/admin"],
    },
    sitemap: "https://waslchat.app/sitemap.xml",
  };
}
