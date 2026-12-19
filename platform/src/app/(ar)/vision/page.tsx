import type { Metadata } from "next";
import VisionPage from "@/components/VisionPage";

export const metadata: Metadata = {
  title: "رؤيتنا — وصل شات",
  description: "وصل البيت الرقمي للعربي: كل طلباتك في مكان واحد بلا بيع انتباه أو بيانات. ثقة تُثبت لا تُدّعى، ذكاء يحترم حدود صاحبه، وشبكة تنمو بدعوة الناس لا بالإعلانات.",
  alternates: { canonical: "/vision", languages: { ar: "/vision", en: "/en/vision" } },
};

export default function Page() {
  return <VisionPage locale="ar" />;
}
