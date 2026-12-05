import Link from "next/link";
import { Facebook, Instagram, Mail } from "lucide-react";
import { site } from "@/content/site";
import { pillClass } from "@/components/ui/Pill";

const h4 = "text-[15px] font-bold uppercase tracking-[0.08em] text-crimson-text";
const link = "text-[15px] text-nav transition-colors hover:text-white";

export function Footer() {
  const year = new Date().getFullYear();
  const f = site.footer;
  return (
    <footer
      className="relative pt-16"
      style={{ backgroundImage: "var(--glow), linear-gradient(#000, #040002)" }}
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-7">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <h4 className={h4}>{f.brandHeading}</h4>
            <p className="mt-6 max-w-[300px] text-[15px] leading-[1.5] text-nav">{f.blurb}</p>
          </div>

          <div>
            <h4 className={h4}>{f.connectHeading}</h4>
            <div className="mt-6 flex items-center gap-4">
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white hover:text-nav">
                <Instagram className="size-6" />
              </a>
              {/* TODO(jet): real Bushwick Facebook URL */}
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-white hover:text-nav">
                <Facebook className="size-6" />
              </a>
              <a href={`mailto:${site.email}`} aria-label="Email" className="text-white hover:text-nav">
                <Mail className="size-6" />
              </a>
            </div>
            <ul className="mt-4 space-y-2">
              <li>
                <a href={`tel:${site.phone.tel}`} className={link}>
                  {site.phone.display}
                </a>
              </li>
              <li>
                <Link href={f.policiesLink.href} className={link}>
                  {f.policiesLink.label}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={h4}>{f.locationHeading}</h4>
            <address className="mt-6 not-italic text-[15px] leading-[31px] text-nav">
              <p>{site.address.street}</p>
              <p>{site.cityLine}</p>
              <ul className="mt-2">
                {site.hours.map((h) => (
                  <li key={h.label}>
                    {h.label}: {h.value}
                  </li>
                ))}
              </ul>
            </address>
          </div>

          <div className="min-w-0">
            <h4 className={h4}>{f.findHeading}</h4>
            <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className={`${link} mt-6 inline-block`}>
              {f.openInMaps}
            </a>
            <iframe
              src={site.mapsEmbed}
              title={site.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-3 block h-[220px] w-full max-w-full rounded-xl border-0 bg-[#1a1a1a]"
            />
          </div>
        </div>

        <nav aria-label="Service areas" className="mt-12 flex flex-wrap justify-center gap-2">
          {site.areaLinks.map((a) => (
            <Link key={a.href} href={a.href} className={pillClass()}>
              {a.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 flex flex-col items-center gap-3 border-t border-line py-8 text-center md:flex-row md:justify-between md:text-left">
          <p className="text-sm text-muted">{f.copyright(year)}</p>
          <a href={site.credit.href} target="_blank" rel="noopener noreferrer" className="text-sm text-credit hover:underline">
            {site.credit.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
