import type { Metadata } from "next";
import { seoDescription, seoPages } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { SeoLandingPage } from "@/components/seo/SeoLandingPage";

const page = seoPages.traditional;

export const metadata: Metadata = pageMetadata({ title: page.title, description: seoDescription(page), path: page.path });

export default function Page() {
  return <SeoLandingPage page={page} />;
}
