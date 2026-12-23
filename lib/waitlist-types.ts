export type WaitlistResponse =
  | { status: "joined" }
  | { status: "exists" }
  | { status: "invalid"; fieldErrors: Partial<Record<string, string>> }
  | { status: "rate_limited" }
  | { status: "error" };

/** Hidden field that only bots fill in. The odd name keeps browser autofill away from it. */
export const HONEYPOT_FIELD = "cr_leave_blank";
