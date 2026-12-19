import type { Metadata } from "next";
import DevelopersPage from "@/components/DevelopersPage";

export const metadata: Metadata = {
  title: "Developers & Bots — Wasl Chat",
  description: "Wasl Chat bots: what is actually available today, how to start as a developer, safe bot rules, and the API/webhooks roadmap not available yet.",
  alternates: { canonical: "/en/developers", languages: { ar: "/developers", en: "/en/developers" } },
};

export default function Page() {
  return <DevelopersPage locale="en" />;
}
