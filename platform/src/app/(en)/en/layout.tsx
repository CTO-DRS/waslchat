import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const arabicSans = IBM_Plex_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"], weight: ["400","500","600","700"], display: "swap" });
import "../../globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://waslchat.app"),
  title: "Wasl Chat · Connect without limits, in complete privacy",
  description: "Wasl Chat is a free Arabic-first messaging app: encrypted private chats, groups, communities, channels, and a smart assistant.",
  applicationName: "Wasl Chat",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Wasl Chat", statusBarStyle: "black-translucent" },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  alternates: { languages: { ar: "/", en: "/en" } },
  openGraph: { title: "Wasl Chat · Connect without limits, in complete privacy", description: "Wasl Chat is a free Arabic-first messaging app: encrypted private chats, groups, communities, channels, and a smart assistant.", type: "website", locale: "en_US", url: "https://waslchat.app/en", siteName: "Wasl Chat", images: [{ url: "/hero.jpg", width: 1600, height: 873, alt: "Wasl Chat" }] },
  twitter: { card: "summary_large_image", images: ["/hero.jpg"] },
};
export const viewport: Viewport = { themeColor: "#0A0B0D" };
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head><script dangerouslySetInnerHTML={{__html:"try{var t=localStorage.getItem('wasl-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}"}} /></head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${arabicSans.variable} antialiased bg-background text-foreground`}>{children}</body>
    </html>
  );
}
