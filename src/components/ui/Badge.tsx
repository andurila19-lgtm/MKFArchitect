import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "stone" | "dark" | "outline" | "accent";
}

export function Badge({
  className,
  variant = "stone",
  children,
  ...props
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center gap-1.5 px-3 py-1 text-[10px] uppercase font-semibold tracking-architect transition-colors";

  const variantStyles = {
    stone: "bg-studio-stone/60 text-studio-charcoal border border-studio-border/60",
    dark: "bg-studio-dark/90 text-studio-canvas border border-white/10",
    outline: "border border-studio-border text-studio-muted bg-transparent",
    accent: "bg-studio-accent/10 text-studio-accent border border-studio-accent/20",
  };

  return (
    <span className={cn(baseStyles, variantStyles[variant], className)} {...props}>
      {children}
    </span>
  );
}
