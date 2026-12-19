import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../../globals.css";

export const metadata: Metadata = {
  title: "Wasl Chat · Connect without limits, in complete privacy",
  description:
    "Wasl Chat is a free Arabic messaging app: encrypted private chats, groups, communities and channels, and a smart assistant.",
  alternates: { languages: { ar: "/", en: "/en" } },
  openGraph: {
    title: "Wasl Chat · Connect without limits, with total privacy",
    description: "End-to-end encrypted private chats, communities and channels, and Wasl AI — Arabic-first, no ads.",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#03060d" };

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
