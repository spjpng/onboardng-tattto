import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  sub,
  className,
  as: Tag = "h2",
}: {
  title: string;
  sub?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      <Tag className="text-[26px] font-bold uppercase leading-tight tracking-[0.12em] text-fg md:text-[28px]">
        {title}
      </Tag>
      {sub ? <p className="mt-2 text-lg leading-[1.6] text-muted">{sub}</p> : null}
    </div>
  );
}

/** Page H1 (Our Artists, Gallery, Our Services, Contact & Policy, Request Your Appointment). */
export function PageHeading({ title, sub, className }: { title: string; sub?: string; className?: string }) {
  return (
    <div className={cn("mx-auto max-w-2xl px-4 text-center", className)}>
      <h1 className="text-[clamp(28px,9vw,44px)] font-bold uppercase leading-[1.1] tracking-[0.12em] text-fg md:text-[45px]">{title}</h1>
      {sub ? <p className="mt-4 text-lg leading-[1.5] text-muted md:text-xl">{sub}</p> : null}
    </div>
  );
}
