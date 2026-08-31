import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  label?: string;
  number?: string;
  title: string;
  highlightText?: string;
  description?: string;
  align?: "left" | "center" | "right";
  theme?: "light" | "dark";
  className?: string;
  children?: React.ReactNode;
}

export function SectionHeader({
  label,
  number,
  title,
  highlightText,
  description,
  align = "left",
  theme = "light",
  className,
  children,
}: SectionHeaderProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-3 md:gap-4 max-w-4xl",
        align === "center" && "mx-auto text-center items-center",
        align === "right" && "ml-auto text-right items-end",
        className
      )}
    >
      {(label || number) && (
        <div className="flex items-center gap-3">
          {number && (
            <span
              className={cn(
                "text-xs font-mono tracking-widest uppercase",
                isDark ? "text-stone-400" : "text-studio-muted"
              )}
            >
              [{number}]
            </span>
          )}
          {label && (
            <span
              className={cn(
                "text-[11px] font-semibold uppercase tracking-widest",
                isDark ? "text-stone-300" : "text-studio-charcoal/80"
              )}
            >
              {label}
            </span>
          )}
          <div
            className={cn(
              "h-[1px] w-8",
              isDark ? "bg-stone-700" : "bg-studio-border"
            )}
          />
        </div>
      )}

      <h2
        className={cn(
          "font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.15]",
          isDark ? "text-stone-100" : "text-studio-charcoal"
        )}
      >
        {title}{" "}
        {highlightText && (
          <span
            className={cn(
              "italic font-serif",
              isDark ? "text-stone-300" : "text-studio-muted"
            )}
          >
            {highlightText}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={cn(
            "text-sm md:text-base font-normal leading-relaxed max-w-2xl",
            isDark ? "text-stone-400" : "text-stone-600"
          )}
        >
          {description}
        </p>
      )}

      {children}
    </div>
  );
}
