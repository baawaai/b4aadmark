import Link from "next/link";
import { type ComponentPropsWithoutRef } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const variants = {
  primary:
    "bg-brand-navy text-white shadow-lg shadow-brand-navy/25 hover:bg-[#002d70] hover:shadow-xl hover:shadow-brand-navy/30 focus-visible:outline-brand-navy",
  secondary:
    "border border-brand-navy/20 bg-brand-surface text-brand-navy shadow-sm hover:border-brand-navy/35 hover:bg-brand-navy/[0.08] hover:text-brand-navy focus-visible:outline-brand-navy",
  ghost:
    "text-brand-navy hover:bg-brand-navy/5 focus-visible:outline-brand-navy",
  /** Glass-style control on dark heroes and navy bands */
  onDark:
    "border border-white/35 bg-white/10 text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/20 hover:text-white focus-visible:outline-white",
  /** Filled CTA on navy backgrounds — hovers to soft gray, not solid white */
  highlight:
    "border border-slate-200/90 bg-slate-100 text-brand-navy shadow-md hover:border-slate-300 hover:bg-slate-200 hover:text-brand-navy focus-visible:outline-white",
} as const;

type Variant = keyof typeof variants;

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  className?: string;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className">;

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

type NativeButtonProps = {
  variant?: Variant;
  className?: string;
} & ComponentPropsWithoutRef<"button">;

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: NativeButtonProps) {
  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}