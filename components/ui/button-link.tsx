import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/cn";

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  arrow?: boolean;
  className?: string;
};

const variantClasses: Record<NonNullable<ButtonLinkProps["variant"]>, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
};

export function ButtonLink({
  children,
  variant = "primary",
  arrow = true,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={cn(variantClasses[variant], "group", className)} {...props}>
      <span>{children}</span>
      {arrow ? (
        <span
          aria-hidden="true"
          className="translate-x-0 text-[0.95em] transition duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      ) : null}
    </Link>
  );
}
