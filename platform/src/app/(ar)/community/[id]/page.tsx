import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SpaceLanding from "@/components/SpaceLanding";
import { parseSpaceId } from "@/lib/spaceLink";

// Public space landing waslchat.app/community/<uuid>. Anything that is not
// a well-formed UUID keeps the branded real 404. Space ids are never
// indexed and no space data is shown.
export const metadata: Metadata = {
  title: "دعوة إلى مجتمع على وصل شات",
  description: "انضم إلى مجتمع عام على وصل شات — حمّل التطبيق أو افتح نسخة الويب ثم افتح الرابط نفسه داخل التطبيق.",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const id = parseSpaceId((await params).id);
  if (!id) notFound();
  return <SpaceLanding locale="ar" kind="community" id={id} />;
}
