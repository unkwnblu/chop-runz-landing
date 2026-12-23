type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  "aria-hidden": true,
} as const;

export const AlertIcon = ({ className = "size-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path d="M12 1.5 23.5 22H.5Z" fill="currentColor" />
    <path d="M10.7 9h2.6v7h-2.6zM10.7 17.4h2.6V20h-2.6z" fill="#fff" />
  </svg>
);

export const ArrowIcon = ({ className = "size-6" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M3 12h17M13 5l7 7-7 7" />
  </svg>
);

export const CopyIcon = ({ className = "size-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M8 8h12v13H8zM16 8V3H4v13h4" />
  </svg>
);

export const ShareIcon = ({ className = "size-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M3 21l1.6-5A9 9 0 1 1 8 19.400Z" strokeLinejoin="round" />
    <path d="M8.500 12h7M12.500 9l3 3-3 3" />
  </svg>
);
