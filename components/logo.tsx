import Image from "next/image";
import fullColour from "@/assets/brand/logo-full-colour.svg";
import onCharcoal from "@/assets/brand/logo-on-charcoal.svg";

/**
 * The supplied horizontal logo. Never redraw, recolour or retype it.
 * Keep it at least 24px high, with clear space of half its height on every side.
 */
export function Logo({ on = "light", className = "h-8" }: { on?: "light" | "charcoal"; className?: string }) {
  return (
    <Image
      src={on === "light" ? fullColour : onCharcoal}
      alt="Chop Runz"
      loading="eager"
      className={`w-auto ${className}`}
    />
  );
}

/** The mark, huge and cropped, tone on tone. Always leave part of the chop line showing. */
export function MarkCrop({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 204.080 200" className={`pointer-events-none absolute ${className}`} fill="currentColor" aria-hidden>
      <path d="M79.72 94.50L24.53 94.50C36.34 41.83 87.07 0.00 140.45 0.00C166.81 0.00 189.05 10.20 204.08 26.86L159.74 67.09C152.97 59.59 142.96 55.00 131.10 55.00C108.11 55.00 86.22 72.24 79.72 94.50Z" />
      <path d="M200.37 105.50C188.56 158.17 137.83 200.00 84.45 200.00C31.07 200.00 -5.43 158.17 0.66 105.50L200.37 105.50Z" />
    </svg>
  );
}
