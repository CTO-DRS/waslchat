// Group invite links are waslchat.app/join?g=<code> (InviteService.urlFor
// in the app, migration 017). The server code shape is 10 lowercase
// alphanumeric chars. This landing only validates the shape — it never
// claims the group exists and shows no group data; joining inside the
// app is the proof, and an invalid or revoked code is refused there.
const CODE_SHAPE = /^[a-z0-9]{10}$/;

export function parseGroupInviteCode(raw: string | string[] | undefined): string | null {
  if (typeof raw !== "string") return null;
  const code = raw.trim().toLowerCase();
  return CODE_SHAPE.test(code) ? code : null;
}
