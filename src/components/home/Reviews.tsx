import { Star } from "lucide-react";
import { home, ui } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

function Stars({ size }: { size: number }) {
  return (
    <span className="flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="fill-gold text-gold" style={{ width: size, height: size }} />
      ))}
    </span>
  );
}

export function Reviews() {
  const r = home.reviews;
  return (
    <Section className="py-20">
      <Reveal className="mx-auto max-w-[1020px] px-4">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-[26px] font-bold uppercase leading-tight tracking-[0.12em] text-fg md:text-[28px]">{r.title}</h2>
          <div className="mt-2" role="img" aria-label={ui.starsLabel}>
            <Stars size={24} />
          </div>
          <p className="mt-3 text-base text-muted">{r.average}</p>
        </div>
        <div className="mt-12 grid items-start gap-6 md:grid-cols-3">
          {r.items.map((item) => (
            <figure key={item.name} className="rounded-xl border border-card-light-border bg-card-light p-5">
              <Stars size={16} />
              <blockquote className="mt-4 text-[17px] italic leading-[23px] text-[#2a2a2a]">&quot;{item.quote}&quot;</blockquote>
              <figcaption className="mt-5 text-sm font-bold uppercase tracking-[0.06em] text-[#111]">{item.name}</figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
