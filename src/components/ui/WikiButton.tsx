import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Common = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "ghost";
};

function classes(variant: "primary" | "ghost", className: string) {
  const base =
    variant === "primary"
      ? "aether-pill px-5 py-2 text-[0.7rem] md:text-xs"
      : "chrome-pill px-5 py-2 text-[0.7rem] md:text-xs";
  return `${base} ${className}`.trim();
}

export function WikiButton({
  children,
  className = "",
  variant = "primary",
  href,
  ...rest
}: Common &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: string;
  }) {
  if (href) {
    return (
      <Link href={href} className={classes(variant, className)}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes(variant, className)} {...rest}>
      {children}
    </button>
  );
}
