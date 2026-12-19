import type { Metadata } from "next";
import VisionPage from "@/components/VisionPage";

export const metadata: Metadata = {
  title: "Our Vision — Wasl Chat",
  description: "Wasl is the Arab's digital home: everything in one place without selling attention or data. Trust proven not claimed, intelligence that respects its owner, and a network grown by inviting people, not ads.",
  alternates: { canonical: "/en/vision", languages: { ar: "/vision", en: "/en/vision" } },
};

export default function Page() {
  return <VisionPage locale="en" />;
}
