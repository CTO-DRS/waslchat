import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProfileLanding from "@/components/ProfileLanding";
import { parseProfileSegment } from "@/lib/profileLink";

// Invite landing waslchat.app/en/@username. Anything that is not a
// well-formed @username keeps the branded real 404.
export async function generateMetadata({ params }: { params: Promise<{ username: string }> }): Promise<Metadata> {
  const username = parseProfileSegment((await params).username);
  if (!username) return {};
  return {
    title: `@${username} on Wasl Chat`,
    description: `Connect with @${username} on Wasl Chat — download the app or open the web app and search for the name inside.`,
    robots: { index: false, follow: false },
  };
}

export default async function Page({ params }: { params: Promise<{ username: string }> }) {
  const username = parseProfileSegment((await params).username);
  if (!username) notFound();
  return <ProfileLanding locale="en" username={username} />;
}
