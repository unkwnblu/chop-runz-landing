import { createHmac } from "node:crypto";
import { fieldErrors, waitlistSchema } from "@/lib/waitlist-schema";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { HONEYPOT_FIELD, type WaitlistResponse } from "@/lib/waitlist-types";

const MAX_BODY_CHARS = 5_000;

// Nigerian mobile networks put many phones behind one IP address, so this is
// loose enough for real people and still stops a script.
const MAX_ATTEMPTS = 20;
const WINDOW_SECONDS = 10 * 60;

const reply = (body: WaitlistResponse, status = 200) => Response.json(body, { status });

function cleanSource(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return value.replace(/[^\w .\-]/g, "").trim().slice(0, 100) || null;
}

/** The IP is stored only as a keyed hash, and only for the rate limit. */
function hashIp(request: Request): string {
  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown";
  return createHmac("sha256", process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").update(ip).digest("hex");
}

export async function POST(request: Request) {
  // Requiring JSON means other websites cannot post here from a plain form.
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return reply({ status: "error" }, 415);
  }

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_CHARS) return reply({ status: "error" }, 413);
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return reply({ status: "error" }, 400);
  }

  // A filled honeypot is a bot. Say yes, save nothing.
  if (body[HONEYPOT_FIELD]) return reply({ status: "joined" });

  const result = waitlistSchema.safeParse(body);
  if (!result.success) {
    return reply({ status: "invalid", fieldErrors: fieldErrors(result.error) }, 422);
  }

  try {
    const db = supabaseAdmin();

    const limit = await db.rpc("waitlist_rate_limit_ok", {
      p_ip_hash: hashIp(request),
      p_max: MAX_ATTEMPTS,
      p_window_seconds: WINDOW_SECONDS,
    });
    if (limit.error) throw new Error(`Rate limit check failed: ${limit.error.message}`);
    if (limit.data !== true) return reply({ status: "rate_limited" }, 429);

    const entry = result.data;
    const { error } = await db.from("waitlist").insert({
      role: entry.role,
      first_name: entry.firstName,
      email: entry.email,
      phone: entry.phone,
      area: entry.area,
      business_name: entry.role === "vendor" ? entry.businessName : null,
      vehicle: entry.role === "rider" ? entry.vehicle : null,
      consent: true,
      consent_at: new Date().toISOString(),
      source: cleanSource(body.source),
    });

    if (error?.code === "23505") return reply({ status: "exists" });
    // Log the code only: the full Postgres message can contain personal details.
    if (error) throw new Error(`Insert failed with code ${error.code}`);
    return reply({ status: "joined" }, 201);
  } catch (error) {
    console.error("[waitlist]", error instanceof Error ? error.message : "Unknown error");
    return reply({ status: "error" }, 500);
  }
}
