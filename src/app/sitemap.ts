import type { MetadataRoute } from "next";
import { seoPages } from "@/content/site";
import { PROD_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/artists",
    "/gallery",
    "/book",
    "/services",
    "/contact",
    ...Object.values(seoPages).map((p) => p.path),
  ];
  return paths.map((p) => ({
    url: `${PROD_URL}${p === "/" ? "" : p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p === "/book" ? 0.9 : 0.7,
  }));
}
