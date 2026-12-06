"use strict";

import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  disabled,
  asChild = false,
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-accent text-black font-medium rounded-full px-6 py-3 hover:bg-accent-hover transition-colors active:scale-95",
    outline:
      "border border-white/10 text-white font-medium rounded-full px-6 py-3 hover:bg-white/5 transition-colors active:scale-95",
    ghost:
      "text-muted-2 font-medium rounded-full px-6 py-3 hover:text-white hover:bg-white/5 transition-colors active:scale-95",
  };
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const classes = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-transform duration-200 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
    variants[variant],
    sizes[size],
    className,
  );

  if (asChild) {
    return (
      <span className={classes}>{children}</span>
    );
  }

  return (
    <button
      className={classes}
      disabled={disabled}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
