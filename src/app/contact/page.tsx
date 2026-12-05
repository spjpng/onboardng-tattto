import type { Metadata } from "next";
import { policy } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { ContactColumn } from "@/components/policy/ContactColumn";
import { PoliciesColumn } from "@/components/policy/PoliciesColumn";
import { PageHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = pageMetadata({ ...policy.meta, path: "/contact" });

export default function ContactPage() {
  return (
    <Section hairline={false} className="pb-24 pt-[88px]">
      <Reveal>
        <PageHeading title={policy.title} sub={policy.sub} />
        <div className="mx-auto mt-16 grid max-w-[1143px] gap-16 px-4 md:grid-cols-2 md:gap-16">
          <ContactColumn />
          <PoliciesColumn />
        </div>
      </Reveal>
    </Section>
  );
}
