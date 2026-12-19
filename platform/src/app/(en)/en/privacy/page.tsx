import type { Metadata } from "next";
import PrivacyPage from "@/components/PrivacyPage";

export const metadata: Metadata = {
  title: "Privacy Policy & Terms — Wasl Chat",
  description: "What Wasl Chat collects, why, where it is stored, who processes it, and how to delete it.",
  alternates: { canonical: "/en/privacy", languages: { ar: "/privacy", en: "/en/privacy" } },
};

export default function Page() {
  return <PrivacyPage locale="en" />;
}
