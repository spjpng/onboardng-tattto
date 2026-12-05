import * as React from "react";
import { cn } from "@/lib/utils";

export const pillClass = (active = false) =>
  cn(
    "inline-flex items-center justify-center rounded-full border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.08em] transition-colors",
    active
      ? "border-crimson bg-crimson text-white"
      : "border-white/12 bg-[#151515] text-muted hover:text-white",
  );

export function Pill({
  active = false,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return <button type="button" className={cn(pillClass(active), "cursor-pointer", className)} {...props} />;
}
