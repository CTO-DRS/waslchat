import type { Metadata } from "next";
import SecurityPage from "@/components/SecurityPage";

export const metadata: Metadata = {
  title: "Security & Trust — Wasl Chat",
  description: "What is end-to-end encrypted in Wasl Chat and what is not, AI limits, data processors, and what we do not claim yet.",
  alternates: { canonical: "/en/security", languages: { ar: "/security", en: "/en/security" } },
};

export default function Page() {
  return <SecurityPage locale="en" />;
}
