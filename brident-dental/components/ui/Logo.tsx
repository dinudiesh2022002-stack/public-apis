import { ToothMark } from "@/components/icons/ServiceIcons";

/**
 * TEMPORARY DEMO WORDMARK.
 * This is a typographic placeholder, not the official Brident logo.
 * Replace with the official asset (with permission) before launch.
 */
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const text = tone === "dark" ? "text-navy" : "text-white";
  const mark = tone === "dark" ? "text-powder" : "text-powder-soft";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`} data-demo-logo="true">
      <ToothMark className={`h-10 w-10 shrink-0 sm:h-11 sm:w-11 ${mark}`} />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[1.65rem] font-medium tracking-[-0.02em] sm:text-[1.85rem] ${text}`}>
          Brident
        </span>
        <span className={`mt-1 text-[0.72rem] tracking-[0.04em] sm:text-[0.8rem] ${tone === "dark" ? "text-navy/80" : "text-white/75"}`}>
          Dental &amp; Orthodontics
        </span>
      </span>
    </span>
  );
}
