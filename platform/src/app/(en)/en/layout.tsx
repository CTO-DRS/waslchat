import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const arabicSans = IBM_Plex_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"], weight: ["400","500","600","700"], display: "swap" });
import "../../globals.css";
export const metadata: Metadata = {
  title: "Wasl Chat · Connect without limits, in complete privacy",
  description: "Wasl Chat is a free Arabic-first messaging app: encrypted private chats, groups, communities, channels, and a smart assistant.",
  alternates: { languages: { ar: "/", en: "/en" } },
  openGraph: { title: "Wasl Chat · Connect without limits, in complete privacy", description: "Wasl Chat is a free Arabic-first messaging app: encrypted private chats, groups, communities, channels, and a smart assistant.", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0A0B0D" };
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className={`${geistSans.variable} ${geistMono.variable} ${arabicSans.variable} antialiased bg-background text-foreground`}>{children}</body>
    </html>
  );
}
