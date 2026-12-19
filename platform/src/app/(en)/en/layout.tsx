import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../../globals.css";

export const metadata: Metadata = {
  title: "Wasl Chat · Connect without limits, in complete privacy",
  description:
    "Wasl Chat is a free Arabic messaging app: encrypted private chats, groups, communities and channels, and a smart assistant.",
  alternates: { languages: { ar: "/", en: "/en" } },
};

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
