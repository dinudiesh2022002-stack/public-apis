import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "peach" | "blue" | "navy" | "ghost";

const styles: Record<Variant, string> = {
  peach:
    "bg-peach text-navy hover:bg-[#f2a689] shadow-[0_8px_24px_-12px_rgba(224,141,108,0.7)]",
  blue: "bg-powder-deep text-white hover:bg-[#335c97] shadow-[0_8px_24px_-12px_rgba(59,103,168,0.7)]",
  navy: "bg-navy text-white hover:bg-navy-soft",
  ghost: "bg-transparent text-navy ring-1 ring-inset ring-navy/20 hover:ring-navy/50 hover:bg-white/60",
};

type Props = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
  icon?: ReactNode;
} & Omit<ComponentProps<"a">, "href">;

export function Button({ href, variant = "peach", children, className = "", arrow = true, icon, ...rest }: Props) {
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[0.95rem] font-medium transition-all duration-300 ease-[var(--ease-soft)] hover:-translate-y-0.5 active:translate-y-0 ${styles[variant]} ${className}`;
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      )}
    </>
  );
  const external = /^(https?:|tel:|mailto:)/.test(href);
  if (external) {
    return (
      <a href={href} className={cls} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}
