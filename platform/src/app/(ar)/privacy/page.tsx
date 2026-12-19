import type { Metadata } from "next";
import PrivacyPage from "@/components/PrivacyPage";

export const metadata: Metadata = {
  title: "سياسة الخصوصية وشروط الاستخدام — وصل شات",
  description: "ما البيانات التي يجمعها وصل شات، ولماذا، وأين تُحفظ، ومن يعالجها، وكيف تحذفها.",
  alternates: { canonical: "/privacy", languages: { ar: "/privacy", en: "/en/privacy" } },
};

export default function Page() {
  return <PrivacyPage locale="ar" />;
}
