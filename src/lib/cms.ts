import type { Metadata } from "next";
import seoDataDefault from "@/data/seoContent.json";
import siteContentDefault from "@/data/siteContent.json";
import { supabase } from "@/lib/supabase";

export interface PageSeoItem {
  id: string;
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robots: string;
}

export interface SeoContentData {
  pages: PageSeoItem[];
}

export type SiteContentData = typeof siteContentDefault;

export function getSeoData(): SeoContentData {
  return seoDataDefault as SeoContentData;
}

export function getPageSeo(slug: string): PageSeoItem | undefined {
  const data = getSeoData();
  return data.pages.find((p) => p.slug === slug || p.slug === `/${slug.replace(/^\//, "")}`);
}

export function getSiteContent(): SiteContentData {
  return siteContentDefault as SiteContentData;
}

export async function getLiveSeoData(): Promise<SeoContentData> {
  const fallback = getSeoData();
  if (!supabase) return fallback;

  try {
    const { data: seoRows, error: seoErr } = await supabase
      .from("seo_pages")
      .select("*")
      .order("display_order", { ascending: true });

    if (!seoErr && seoRows && seoRows.length > 0) {
      return {
        pages: seoRows.map((r: any) => ({
          id: r.id,
          slug: r.slug,
          name: r.name,
          metaTitle: r.meta_title,
          metaDescription: r.meta_description,
          metaKeywords: r.meta_keywords || "",
          canonicalUrl: r.canonical_url,
          ogTitle: r.og_title || r.meta_title,
          ogDescription: r.og_description || r.meta_description,
          ogImage: r.og_image || "/images/tumu/hero_turquoise.png",
          robots: r.robots || "index, follow",
        })),
      };
    }

    const { data: cmsRows } = await supabase
      .from("cms_data")
      .select("value")
      .eq("key", "seo")
      .maybeSingle();

    if (cmsRows && cmsRows.value?.pages?.length > 0) {
      return cmsRows.value as SeoContentData;
    }
  } catch {
    // Fallback to static JSON
  }

  return fallback;
}

export async function getLivePageSeo(slug: string): Promise<PageSeoItem | undefined> {
  const normalized = slug === "/" ? "/" : `/${slug.replace(/^\//, "")}`;
  const data = await getLiveSeoData();
  return data.pages.find((p) => p.slug === slug || p.slug === normalized);
}

export async function buildPageMetadata(slug: string, fallback: Metadata): Promise<Metadata> {
  const seo = await getLivePageSeo(slug);
  if (!seo) return fallback;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tumu.ae";
  const keywords = seo.metaKeywords
    ? seo.metaKeywords.split(",").map((k) => k.trim()).filter(Boolean)
    : undefined;
  const noIndex = seo.robots?.toLowerCase().includes("noindex");
  const noFollow = seo.robots?.toLowerCase().includes("nofollow");

  return {
    ...fallback,
    title: seo.metaTitle || fallback.title,
    description: seo.metaDescription || fallback.description,
    keywords: keywords || fallback.keywords,
    alternates: {
      ...(fallback.alternates || {}),
      canonical: seo.canonicalUrl || seo.slug || (fallback.alternates?.canonical as string),
    },
    openGraph: {
      ...(fallback.openGraph || {}),
      title: seo.ogTitle || seo.metaTitle || (fallback.openGraph?.title as string),
      description: seo.ogDescription || seo.metaDescription || (fallback.openGraph?.description as string),
      url: seo.canonicalUrl || `${siteUrl}${seo.slug === "/" ? "" : seo.slug}`,
      images: seo.ogImage ? [{ url: seo.ogImage }] : fallback.openGraph?.images,
    },
    robots: {
      index: !noIndex,
      follow: !noFollow,
    },
  };
}

