import type { Metadata } from "next";
import JoinLanding from "@/components/JoinLanding";
import { parseGroupInviteCode } from "@/lib/groupInvite";

// Group invite landing waslchat.app/join?g=<code>. This path did not
// exist on the platform, so invitees without the app hit a 404. Codes
// are never indexed and no group data is shown.
export const metadata: Metadata = {
  title: "دعوة إلى مجموعة على وصل شات",
  description: "انضم إلى مجموعة خاصة على وصل شات — حمّل التطبيق أو افتح نسخة الويب والصق رمز الدعوة داخل التطبيق.",
  robots: { index: false, follow: false },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ g?: string | string[] }> }) {
  const code = parseGroupInviteCode((await searchParams).g);
  return <JoinLanding locale="ar" code={code} />;
}
