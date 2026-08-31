import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "dark" | "stone";
  size?: "sm" | "md" | "lg" | "icon";
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium tracking-wider uppercase text-xs transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-studio-charcoal disabled:pointer-events-none disabled:opacity-50 select-none group";

    const variantStyles = {
      primary:
        "bg-studio-charcoal text-studio-canvas hover:bg-studio-dark border border-studio-charcoal shadow-sm",
      secondary:
        "bg-studio-sand text-studio-charcoal hover:bg-studio-stone border border-studio-border",
      outline:
        "border border-studio-charcoal/40 text-studio-charcoal hover:border-studio-charcoal hover:bg-studio-charcoal hover:text-studio-canvas",
      ghost:
        "text-studio-charcoal hover:text-studio-dark hover:bg-studio-stone/40 border border-transparent",
      dark: "bg-studio-canvas text-studio-dark hover:bg-studio-stone border border-studio-stone",
      stone:
        "bg-stone-200 text-stone-900 hover:bg-stone-300 border border-stone-300",
    };

    const sizeStyles = {
      sm: "h-9 px-4 py-2 text-[11px]",
      md: "h-11 px-6 py-2.5 text-xs",
      lg: "h-13 px-8 py-3.5 text-xs tracking-widest",
      icon: "h-10 w-10 p-0",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
