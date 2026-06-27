"use client";
import { cn } from "@/lib/cn";
import { forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "gold" | "danger";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none select-none whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/60";

const variants: Record<Variant, string> = {
  primary: "bg-teal text-[#04201c] hover:brightness-110 shadow-[0_6px_24px_rgba(22,224,200,0.30)]",
  secondary: "glass text-text hover:bg-white/10",
  ghost: "text-muted hover:text-text hover:bg-white/5",
  gold: "bg-gold text-[#1c1605] hover:brightness-110 shadow-[0_6px_24px_rgba(200,168,98,0.28)]",
  danger: "bg-danger/15 text-danger hover:bg-danger/25",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-13 px-7 text-base",
};

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  full?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", size = "md", full, className, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], full && "w-full", className)}
      {...props}
    />
  );
});
