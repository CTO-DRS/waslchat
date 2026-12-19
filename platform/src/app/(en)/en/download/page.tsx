import type { Metadata } from "next";
import DownloadPage from "@/components/DownloadPage";

export const metadata: Metadata = {
  title: "Download Wasl Chat for Android",
  description: "Download Wasl Chat 2.4.1+103 for Android, free with no ads, and install in four steps.",
  alternates: { canonical: "/en/download", languages: { ar: "/download", en: "/en/download" } },
};

export default function Page() {
  return <DownloadPage locale="en" />;
}
