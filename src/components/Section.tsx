"use strict";

import { cn } from "@/lib/utils";

export interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  padding?: "none" | "sm" | "md" | "lg" | "xl";
}

const padMap: Record<NonNullable<SectionProps["padding"]>, string> = {
  none: "py-0",
  sm: "py-12 md:py-20",
  md: "py-16 md:py-24",
  lg: "py-20 md:py-32",
  xl: "py-24 md:py-40",
};

export function Section({
  children,
  className,
  id,
  padding = "lg",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative bg-surface",
        padMap[padding],
        "overflow-hidden",
        className,
      )}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  title,
  subtitle,
  className,
  textAlign = "center",
}: {
  title: string;
  subtitle?: string;
  className?: string;
  textAlign?: "center" | "left";
}) {
  return (
    <div
      className={cn(
        "mx-auto",
        textAlign === "center" ? "max-w-3xl text-center" : "max-w-lg",
        className,
      )}
    >
      <span className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-3 flex items-center justify-center gap-2">
        <span className="w-3 h-0.5 bg-accent rounded-full" />
        01
      </span>
      <h2
        className={cn(
          "text-4xl md:text-6xl font-light leading-tight tracking-tight text-white mb-4",
          textAlign === "center" ? "mx-auto" : "",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted text-lg md:text-xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
