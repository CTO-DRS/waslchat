import type { Metadata } from "next";
import SecurityPage from "@/components/SecurityPage";

export const metadata: Metadata = {
  title: "الأمان والثقة — وصل شات",
  description: "ما هو مشفّر من طرف لطرف في وصل شات وما ليس، وحدود الذكاء الاصطناعي، ومعالجو البيانات، وما لا ندّعيه بعد.",
  alternates: { canonical: "/security", languages: { ar: "/security", en: "/en/security" } },
};

export default function Page() {
  return <SecurityPage locale="ar" />;
}
