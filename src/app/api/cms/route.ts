import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import {
  supabase,
  fetchFillingCollections,
  syncFillingCollectionsToSupabase,
} from "@/lib/supabase";

export const dynamic = "force-static";

const seoFilePath = path.join(process.cwd(), "src/data/seoContent.json");
const contentFilePath = path.join(process.cwd(), "src/data/siteContent.json");

export async function GET() {
  try {
    let seoData: any = { pages: [] };
    let contentData: any = {};

    if (fs.existsSync(seoFilePath)) {
      const seoRaw = fs.readFileSync(seoFilePath, "utf-8");
      seoData = JSON.parse(seoRaw);
    }

    if (fs.existsSync(contentFilePath)) {
      const contentRaw = fs.readFileSync(contentFilePath, "utf-8");
      contentData = JSON.parse(contentRaw);
    }

    if (supabase) {
      try {
        const { data } = await supabase
          .from("cms_data")
          .select("key, value")
          .in("key", ["seo", "content"]);
        if (data && data.length > 0) {
          for (const row of data) {
            if (row.key === "seo" && row.value) seoData = row.value;
            if (row.key === "content" && row.value) contentData = row.value;
          }
        }
      } catch {
        // Table may not exist yet; fall back to local JSON files
      }

      // Prefer live `seo_pages` table if populated
      try {
        const { data: seoRows, error: seoErr } = await supabase
          .from("seo_pages")
          .select("*")
          .order("display_order", { ascending: true });
        if (!seoErr && seoRows && seoRows.length > 0) {
          seoData = {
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
      } catch {
        // Table may not exist yet
      }

      // Prefer live `filling_collections` + `fillings` tables if populated
      try {
        const liveCollections = await fetchFillingCollections();
        if (liveCollections && liveCollections.length > 0) {
          const totalFillings = liveCollections.reduce(
            (sum, col) => sum + (col.items?.length || 0),
            0
          );
          contentData = {
            ...contentData,
            flavoursPage: {
              ...(contentData?.flavoursPage || {}),
              collections: liveCollections,
              ...(totalFillings > 0 ? { creamCount: String(totalFillings) } : {}),
            },
          };
        }
      } catch {
        // Table may not exist yet
      }
    }

    return NextResponse.json(
      {
        success: true,
        seo: seoData,
        content: contentData,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error: any) {
    console.error("Error reading CMS data:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to load CMS data" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { seo, content } = body;

    // 1. Write to local JSON files (works in local dev; safely ignored on read-only serverless FS)
    try {
      if (seo) {
        fs.writeFileSync(seoFilePath, JSON.stringify(seo, null, 2), "utf-8");
      }
      if (content) {
        fs.writeFileSync(contentFilePath, JSON.stringify(content, null, 2), "utf-8");
      }
    } catch {
      // Read-only filesystem (e.g. Vercel)
    }

    // 2. Persist to Supabase tables if configured
    if (supabase) {
      try {
        const rows: { key: string; value: any; updated_at: string }[] = [];
        const now = new Date().toISOString();
        if (seo) rows.push({ key: "seo", value: seo, updated_at: now });
        if (content) rows.push({ key: "content", value: content, updated_at: now });
        if (rows.length > 0) {
          await supabase.from("cms_data").upsert(rows, { onConflict: "key" });
        }
      } catch {
        // Ignore if `cms_data` table is not created yet
      }

      // Sync normalized `seo_pages` table
      if (seo?.pages && Array.isArray(seo.pages)) {
        try {
          const seoRows = seo.pages.map((p: any, idx: number) => ({
            id: p.id,
            slug: p.slug,
            name: p.name,
            meta_title: p.metaTitle || "",
            meta_description: p.metaDescription || "",
            meta_keywords: p.metaKeywords || "",
            canonical_url: p.canonicalUrl || "",
            og_title: p.ogTitle || "",
            og_description: p.ogDescription || "",
            og_image: p.ogImage || "/images/tumu/hero_turquoise.png",
            robots: p.robots || "index, follow",
            display_order: idx + 1,
            updated_at: new Date().toISOString(),
          }));
          if (seoRows.length > 0) {
            await supabase.from("seo_pages").upsert(seoRows, { onConflict: "id" });
          }
        } catch {
          // Ignore if `seo_pages` table is not created yet
        }
      }

      // Sync normalized `filling_collections` + `fillings` tables
      if (content?.flavoursPage?.collections && Array.isArray(content.flavoursPage.collections)) {
        try {
          await syncFillingCollectionsToSupabase(content.flavoursPage.collections);
        } catch {
          // Ignore if filling tables are not created yet
        }
      }
    }

    return NextResponse.json({
      success: true,
      message: "CMS content and SEO updated successfully!",
    });
  } catch (error: any) {
    console.error("Error saving CMS data:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to save CMS data" },
      { status: 500 }
    );
  }
}
