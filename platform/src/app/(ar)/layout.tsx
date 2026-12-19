import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../globals.css";

export const metadata: Metadata = {
  title: "وصل شات · تواصل بلا حدود، بخصوصية تامة",
  description:
    "وصل شات تطبيق مراسلة عربي مجاني: محادثات خاصة مشفّرة، مجموعات، مجتمعات وقنوات، ومساعد ذكي.",
  alternates: { languages: { ar: "/", en: "/en" } },
  openGraph: {
    title: "وصل شات · تواصل بلا حدود، بخصوصية تامة",
    description: "محادثات خاصة مشفّرة من طرف لطرف، مجتمعات وقنوات، ووصل AI — عربي أولاً وبلا إعلانات.",
    type: "website",
    locale: "ar_SA",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a0b0f" };

export default function ArabicLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
