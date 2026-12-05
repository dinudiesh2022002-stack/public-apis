import type { ServiceIcon } from "@/lib/site";

type Props = { name: ServiceIcon; className?: string };

/**
 * Hand-drawn line icons for dental services (lucide has no tooth set).
 * 1.5px strokes, round caps — tuned to sit beside DM Sans.
 */
export function ServiceGlyph({ name, className = "h-9 w-9" }: Props) {
  const common = {
    className,
    viewBox: "0 0 40 40",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "tooth":
      return (
        <svg {...common}>
          <path d="M13.5 6.5c-4.4 0-7 3.3-7 7.6 0 3.6 1.6 6 2.6 8.7.9 2.6 1.2 5.6 1.8 8.1.5 2 1.4 3.6 2.9 3.6 1.9 0 2.3-2.6 2.8-5.3.4-2.2.9-4.2 3.4-4.2s3 2 3.4 4.2c.5 2.7.9 5.3 2.8 5.3 1.5 0 2.4-1.6 2.9-3.6.6-2.5.9-5.5 1.8-8.1 1-2.7 2.6-5.1 2.6-8.7 0-4.3-2.6-7.6-7-7.6-2.6 0-4 1.3-6.5 1.3s-3.9-1.3-6.5-1.3Z" />
          <path d="M14 11.5c1.6.8 3.6 1.2 6 1.2" opacity=".55" />
        </svg>
      );
    case "braces":
      return (
        <svg {...common}>
          <rect x="5" y="13" width="9" height="10" rx="2.5" />
          <rect x="15.5" y="13" width="9" height="10" rx="2.5" />
          <rect x="26" y="13" width="9" height="10" rx="2.5" />
          <path d="M3 18h34" />
          <path d="M7.5 26.5c3.5 3 7.7 4.5 12.5 4.5s9-1.5 12.5-4.5" opacity=".55" />
        </svg>
      );
    case "implant":
      return (
        <svg {...common}>
          <path d="M11 9.5C11 6.5 13 5 15.5 5c1.8 0 2.7.9 4.5.9S22.7 5 24.5 5C27 5 29 6.5 29 9.5c0 2.2-1 3.8-1.8 5.5H12.8C12 13.3 11 11.7 11 9.5Z" />
          <path d="M13 15h14" />
          <path d="M15 19h10M15.5 23h9M16 27h8M17 31h6M18.5 35h3" />
        </svg>
      );
    case "sparkle":
      return (
        <svg {...common}>
          <path d="M11.5 9c-4 0-6.5 3-6.5 7 0 3.3 1.5 5.5 2.4 8 .8 2.4 1.1 5.2 1.7 7.5.4 1.8 1.3 3.3 2.7 3.3 1.8 0 2.1-2.4 2.6-4.9.4-2 .8-3.9 3.1-3.9s2.7 1.9 3.1 3.9c.5 2.5.8 4.9 2.6 4.9 1.4 0 2.3-1.5 2.7-3.3.6-2.3.9-5.1 1.7-7.5.3-.8.6-1.6.9-2.3" />
          <path d="M11.5 9c2.4 0 3.7 1.2 6 1.2" />
          <path d="M30 4v8M26 8h8M33 15.5v4M31 17.5h4" />
        </svg>
      );
    case "emergency":
      return (
        <svg {...common}>
          <path d="M15 5h10v10h10v10H25v10H15V25H5V15h10Z" />
        </svg>
      );
    case "child":
      return (
        <svg {...common}>
          <circle cx="20" cy="21" r="13" />
          <path d="M11 15c2-5 7-7.5 12-6 2.5.8 4.5 2.5 5.7 4.8" />
          <path d="M15 11.5c1.5 1.8 4 2.8 7 2.4" />
          <circle cx="15.5" cy="20" r="1" fill="currentColor" stroke="none" />
          <circle cx="24.5" cy="20" r="1" fill="currentColor" stroke="none" />
          <path d="M15 25.5c1.3 1.6 3 2.5 5 2.5s3.7-.9 5-2.5" />
          <path d="M7 21H5.5M34.5 21H33" opacity=".55" />
        </svg>
      );
  }
}

/** Logo mark — a single-line tooth, echoing the reference composition */
export function ToothMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M16 6.5c-5.6 0-8.5 4.2-8.5 9.2 0 4.4 2 7.2 3.2 10.4 1.2 3.2 1.4 6.8 2.2 9.8.6 2.4 1.7 4.6 3.6 4.6 2.4 0 2.8-3.2 3.4-6.4.5-2.6 1.1-5 4.1-5s3.6 2.4 4.1 5c.6 3.2 1 6.4 3.4 6.4 1.9 0 3-2.2 3.6-4.6.8-3 1-6.6 2.2-9.8 1.2-3.2 3.2-6 3.2-10.4 0-5-2.9-9.2-8.5-9.2-3.1 0-4.8 1.6-8 1.6s-4.9-1.6-8-1.6Z" />
      <path d="M17.5 13.5v7.5M24 14v10M30.5 13.5v7.5" opacity=".9" />
    </svg>
  );
}
