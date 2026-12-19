import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "وصل شات · Wasl Chat",
    short_name: "وصل شات",
    description:
      "وصل شات تطبيق مراسلة عربي مجاني: محادثات خاصة مشفّرة، مجموعات، مجتمعات وقنوات، ومساعد ذكي.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0B0D",
    theme_color: "#06b6d4",
    lang: "ar",
    dir: "rtl",
    // NOTE: PNG icons (192/512, maskable) are generated locally at
    // platform/public/icons/icon-192.png and icon-512.png, but the text-only
    // snapshot push cannot transfer binaries, so they are NOT in this PR.
    // Until they are uploaded via the GitHub web UI, the manifest honestly
    // references only the SVG icon that actually ships. After upload, add:
    // { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any maskable" },
    // { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
