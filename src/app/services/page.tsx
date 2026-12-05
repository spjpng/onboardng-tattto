import type { Metadata } from "next";
import Link from "next/link";
import { servicesPage } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { buttonVariants } from "@/components/ui/button";
import { PageHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = pageMetadata({ ...servicesPage.meta, path: "/services" });

export default function ServicesPage() {
  return (
    <Section hairline={false} className="pb-24 pt-[88px]">
      <Reveal>
        <PageHeading title={servicesPage.title} sub={servicesPage.sub} />
        <ServiceGrid />
        <div className="mt-20 text-center">
          <h2 className="text-[26px] font-bold uppercase tracking-[0.12em] text-fg md:text-[28px]">{servicesPage.ctaTitle}</h2>
          <Link href={servicesPage.ctaButton.href} className={`${buttonVariants()} mt-8`}>
            {servicesPage.ctaButton.label}
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
