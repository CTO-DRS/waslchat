import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SpaceLanding from "@/components/SpaceLanding";
import { parseSpaceId } from "@/lib/spaceLink";

// Public space landing waslchat.app/channel/<uuid>. Anything that is not
// a well-formed UUID keeps the branded real 404. Space ids are never
// indexed and no space data is shown.
export const metadata: Metadata = {
  title: "A channel invitation on Wasl Chat",
  description: "Follow a public channel on Wasl Chat — download the app or open the web app, then open this same link inside.",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const id = parseSpaceId((await params).id);
  if (!id) notFound();
  return <SpaceLanding locale="en" kind="channel" id={id} />;
}
