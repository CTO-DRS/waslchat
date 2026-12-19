import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../globals.css";

export const metadata: Metadata = {
  title: "وصل شات · تواصل بلا حدود، بخصوصية تامة",
  description:
    "وصل شات تطبيق مراسلة عربي مجاني: محادثات خاصة مشفّرة، مجموعات، مجتمعات وقنوات، ومساعد ذكي.",
  alternates: { languages: { ar: "/", en: "/en" } },
};

export default function ArabicLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
