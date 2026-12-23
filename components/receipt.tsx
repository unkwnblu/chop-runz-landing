"use client";

import { useState, type RefObject } from "react";
import { ROLE_ACTION, VEHICLE_NAME } from "@/lib/roles";
import { CopyIcon, ShareIcon } from "./icons";
import { useWaitlist } from "./waitlist-provider";

const SHARE_TEXT = "Chop Runz is coming. I just joined the waitlist, you can too:";

function shareLink(source: string) {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || window.location.origin;
  return `${base}/?utm_source=${source}`;
}

export function Tick() {
  return (
    <svg viewBox="0 0 56 56" className="tick-disc size-14 shrink-0 overflow-hidden rounded-full" aria-hidden>
      <circle cx="28" cy="28" r="28" fill="var(--success)" />
      <path d="m15 29 9 9 18-20" stroke="#fff" strokeWidth="6" fill="none" />
      <rect className="tick-cover" x="10" y="12" width="36" height="32" fill="var(--success)" />
    </svg>
  );
}

type ReceiptProps = { headingRef: RefObject<HTMLHeadingElement | null>; hero: boolean };

export function Receipt({ headingRef, hero }: ReceiptProps) {
  const Heading = hero ? "h2" : "h3";
  const { values, status, editAgain } = useWaitlist();
  const [copied, setCopied] = useState<"" | "yes" | "no">("");
  const isNew = status === "success";
  const email = values.email.trim().toLowerCase();

  const rows: [string, string][] = isNew
    ? [
        ["Joining to", values.role ? ROLE_ACTION[values.role] : ""],
        ...(values.role === "vendor" ? [["Business", values.businessName] as [string, string]] : []),
        ...(values.role === "rider" && values.vehicle
          ? [["Vehicle", VEHICLE_NAME[values.vehicle]] as [string, string]]
          : []),
        ["Area", values.area],
        ["Email", email],
      ]
    : [["Email", email]];

  async function copy() {
    try {
      await navigator.clipboard.writeText(shareLink("copied_link"));
      setCopied("yes");
    } catch {
      setCopied("no");
    }
  }

  return (
    <div className="receipt on-light text-charcoal">
      <div className={`bg-white p-5 sm:p-6 ${hero ? "border-2 border-b-0 border-charcoal" : ""}`}>
        <div className="flex items-center gap-4">
          <Tick />
          <Heading ref={headingRef} tabIndex={-1} className="min-w-0 text-3xl outline-none [overflow-wrap:anywhere]">
            {isNew ? `You're on the list, ${values.firstName.trim()}` : "You're already on the list"}
          </Heading>
        </div>
        <p className="mt-4 font-medium">
          {isNew
            ? "We'll contact you when Chop Runz launches."
            : "This email joined earlier, so your spot is safe. There's nothing else to do."}
        </p>

        <dl className="mt-4 border-y-2 border-dashed border-line py-3 text-[0.9375rem]">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-1">
              <dt className="shrink-0 font-medium text-muted">{label}</dt>
              <dd className="min-w-0 text-right font-bold [overflow-wrap:anywhere]">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 font-extrabold tracking-tight">Tell someone who loves good food</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              const text = encodeURIComponent(`${SHARE_TEXT} ${shareLink("whatsapp_share")}`);
              window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
            }}
          >
            <ShareIcon /> Share on WhatsApp
          </button>
          <button type="button" className="btn btn-outline" onClick={copy}>
            <CopyIcon /> {copied === "yes" ? "Link copied" : "Copy link"}
          </button>
        </div>
        <p role="status" className="text-sm font-semibold">
          {copied === "yes" && <span className="sr-only">Link copied</span>}
          {copied === "no" && (
            <span className="mt-2 block [overflow-wrap:anywhere]">
              Copying is blocked here. Press and hold this link: {shareLink("copied_link")}
            </span>
          )}
        </p>
        {!isNew && (
          <button type="button" onClick={editAgain} className="mt-2 min-h-12 font-bold underline underline-offset-4">
            Use a different email
          </button>
        )}
      </div>
      <div
        className="receipt-edge"
        style={hero ? ({ "--edge": "var(--charcoal)" } as React.CSSProperties) : undefined}
      />
    </div>
  );
}
