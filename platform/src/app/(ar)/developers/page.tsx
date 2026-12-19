import type { Metadata } from "next";
import DevelopersPage from "@/components/DevelopersPage";

export const metadata: Metadata = {
  title: "المطورون والبوتات — وصل شات",
  description: "بوتات وصل شات: ما المتاح اليوم فعلاً، كيف تبدأ كمطوّر، قواعد بوت آمنة، وخارطة طريق API وwebhooks غير المتاحة بعد.",
  alternates: { canonical: "/developers", languages: { ar: "/developers", en: "/en/developers" } },
};

export default function Page() {
  return <DevelopersPage locale="ar" />;
}
