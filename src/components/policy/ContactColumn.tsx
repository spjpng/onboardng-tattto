import { CircleAlert, Clock, MapPin, Phone, type LucideIcon } from "lucide-react";
import { policy, site } from "@/content/site";

function Row({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <Icon aria-hidden className="mt-0.5 size-6 shrink-0 text-crimson-text" strokeWidth={1.75} />
      <div className="min-w-0">
        <h3 className="text-base font-bold uppercase text-white">{label}</h3>
        <div className="mt-1 break-words text-base leading-[1.7] text-muted">{children}</div>
      </div>
    </div>
  );
}

export function ContactColumn() {
  const c = policy.contact;
  return (
    <div className="min-w-0">
      <h2 className="border-b border-line pb-4 text-[26px] font-bold uppercase tracking-[0.1em] text-fg md:text-[29px]">
        {c.title}
      </h2>
      <div className="mt-8 space-y-8">
        <Row icon={MapPin} label={c.location.label}>
          {c.location.lines.map((l) => (
            <p key={l} className="leading-[1.5]">
              {l}
            </p>
          ))}
        </Row>
        <Row icon={Clock} label={c.hours.label}>
          {c.hours.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </Row>
        <Row icon={Phone} label={c.phone.label}>
          <a href={`tel:${site.phone.tel}`} className="hover:text-white">
            {site.phone.display}
          </a>
        </Row>
        <Row icon={CircleAlert} label={c.amenitiesLabel}>
          <ul className="text-sm leading-[1.65]">
            {policy.amenities.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </Row>
      </div>
      <iframe
        src={site.mapsEmbed}
        title={site.mapTitle}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="mt-12 block h-[300px] w-full max-w-full rounded-xl border-0 bg-[#1a1a1a] grayscale"
      />
    </div>
  );
}
