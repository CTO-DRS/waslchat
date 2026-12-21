import type { Metadata } from "next";
import JoinLanding from "@/components/JoinLanding";
import { parseGroupInviteCode } from "@/lib/groupInvite";

// Group invite landing waslchat.app/en/join?g=<code>. Codes are never
// indexed and no group data is shown.
export const metadata: Metadata = {
  title: "A group invitation on Wasl Chat",
  description: "Join a private group on Wasl Chat — download the app or open the web app and paste the invite code inside.",
  robots: { index: false, follow: false },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ g?: string | string[] }> }) {
  const code = parseGroupInviteCode((await searchParams).g);
  return <JoinLanding locale="en" code={code} />;
}
