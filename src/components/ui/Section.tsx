import { cn } from "@/lib/utils";
import { GrainOverlay } from "./GrainOverlay";

/** Dark section with grain, optional crimson bottom glow and a 1px hairline on top. */
export function Section({
  className,
  glow = false,
  hairline = true,
  children,
  ...rest
}: React.HTMLAttributes<HTMLElement> & { glow?: boolean; hairline?: boolean }) {
  return (
    <section
      className={cn("relative isolate", hairline && "border-t border-line", glow && "glow-bottom", className)}
      {...rest}
    >
      <GrainOverlay />
      <div className="relative">{children}</div>
    </section>
  );
}
