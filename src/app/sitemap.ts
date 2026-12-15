import { MetadataRoute } from "next";
import { getLiveSeoData } from "@/lib/cms";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tumu.ae";
  const currentDate = new Date();
  const seoData = await getLiveSeoData();

  return seoData.pages.map((p) => {
    const isHome = p.slug === "/";
    return {
      url: p.canonicalUrl || `${baseUrl}${isHome ? "" : p.slug}`,
      lastModified: currentDate,
      changeFrequency: isHome ? "daily" : "weekly",
      priority: isHome ? 1.0 : 0.85,
    };
  });
}
