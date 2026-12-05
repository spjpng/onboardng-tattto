import { Download } from "lucide-react";
import { policy } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const subhead = "text-xl font-bold uppercase tracking-[0.02em] text-crimson-text";

export function PoliciesColumn() {
  const a = policy.aftercare;
  return (
    <div className="min-w-0">
      <h2 className="border-b border-line pb-4 text-[26px] font-bold uppercase tracking-[0.1em] text-fg md:text-[29px]">
        {policy.policiesTitle}
      </h2>
      <div className="mt-8 space-y-10">
        {policy.policies.map((p) => (
          <div key={p.title}>
            <h3 className={subhead}>{p.title}</h3>
            <p className="mt-4 break-words text-base leading-[1.6] text-muted">{p.text}</p>
          </div>
        ))}
        <div className="rounded-xl border border-crimson/40 bg-[rgba(151,12,28,0.08)] p-6 md:p-8">
          <h3 className={subhead}>{a.title}</h3>
          <p className="mt-4 text-[17px] leading-[1.5] text-muted">{a.text}</p>
          {/* TODO(jet): add public/aftercare.pdf */}
          <a
            href={a.href}
            download
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-6 whitespace-normal px-5 py-2.5 text-center")}
          >
            <Download className="size-4" />
            {a.button}
          </a>
        </div>
      </div>
    </div>
  );
}
