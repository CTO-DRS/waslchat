import type { Metadata } from "next";
import DownloadPage from "@/components/DownloadPage";

export const metadata: Metadata = {
  title: "تحميل وصل شات لأندرويد",
  description: "حمّل وصل شات 2.4.1+103 لأندرويد مجاناً وبدون إعلانات، وثبّته في أربع خطوات.",
  alternates: { canonical: "/download", languages: { ar: "/download", en: "/en/download" } },
};

export default function Page() {
  return <DownloadPage locale="ar" />;
}
