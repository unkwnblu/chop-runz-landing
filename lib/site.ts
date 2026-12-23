/**
 * Everything the Chop Runz team still has to supply lives here.
 * A value of null shows a visible "[Add ...]" placeholder on the page.
 */
export const site = {
  name: "Chop Runz",
  title: "Chop Runz | Good food is on the run",
  description:
    "Chop Runz is bringing your favourite restaurants and stores to your door. Join the waitlist and be first to order.",
  contactEmail: null as string | null,
  /** Registered business name, shown in the footer and on the privacy page. */
  legalName: null as string | null,
  socials: [
    { label: "Instagram", href: null as string | null },
    { label: "X", href: null as string | null },
    { label: "TikTok", href: null as string | null },
    { label: "WhatsApp", href: null as string | null },
  ],
};

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
