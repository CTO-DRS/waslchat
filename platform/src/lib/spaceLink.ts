// Public space links are waslchat.app/channel/<uuid> and
// waslchat.app/community/<uuid> (SpaceLink in the app). Channels and
// communities had no shareable link at all — only manual name search.
// This landing only validates the UUID shape — it never claims the
// space exists and shows no space data; joining inside the app is the
// proof, and a private or deleted space is refused there server-side.
const UUID_SHAPE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export type SpaceKind = "channel" | "community";

export function parseSpaceId(raw: string | undefined): string | null {
  if (typeof raw !== "string") return null;
  const id = raw.trim().toLowerCase();
  return UUID_SHAPE.test(id) ? id : null;
}
