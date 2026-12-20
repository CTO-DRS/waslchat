// Invite links are waslchat.app/@username (UsernameService.profileLink in
// the app). Any existing username is 4-24 chars of [a-z0-9_.] with no
// leading/trailing dot and no double dot (migration 055 rules); new names
// are 5-20. This landing only validates the shape — it never claims the
// account exists and shows no profile data.
const ANY_FORMAT = /^[a-z0-9_.]{4,24}$/;
const BAD_DOTS = /(^\.|\.$|\.\.)/;

export function parseProfileSegment(segment: string): string | null {
  let decoded: string;
  try {
    decoded = decodeURIComponent(segment);
  } catch {
    return null;
  }
  if (!decoded.startsWith("@")) return null;
  const username = decoded.slice(1).toLowerCase();
  if (!ANY_FORMAT.test(username) || BAD_DOTS.test(username)) return null;
  return username;
}
