import { createClient } from "@supabase/supabase-js";

// Supabase client configuration
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Types
export interface Flavor {
  id: string;
  name: string;
  category: string;
  description?: string;
  image: string;
  color?: string;
  textColor?: string;
  tag?: string;
  tagBg?: string;
  tagText?: string;
  display_order?: number;
  is_active?: boolean;
}

export interface StoreLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  country?: string;
  phone?: string;
  opening_hours?: string;
  hours?: string;
  google_maps_url: string;
  map_embed_url?: string;
  latitude?: number;
  longitude?: number;
  image?: string;
  status?: "Open Now" | "Coming Soon" | "Renovating";
  is_active?: boolean;
  display_order?: number;
}

export interface CreamFillingItem {
  id?: string;
  collection_id?: string;
  name: string;
  description?: string;
  swatch_hex?: string;
  display_order?: number;
  is_active?: boolean;
}

export interface FillingCollection {
  id: string;
  title: string;
  subtitle?: string;
  card_variant?: "translucent" | "blue" | "teal";
  bg_color?: string;
  display_order?: number;
  is_active?: boolean;
  items: CreamFillingItem[];
}

export interface FaqDbItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  display_order?: number;
  is_active?: boolean;
}

export interface InquiryItem {
  id?: string;
  type: "contact" | "franchise" | "catering";
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  location?: string;
  interest_or_format?: string;
  message?: string;
  status?: "new" | "contacted" | "archived";
  created_at?: string;
}

// Curated default initial data for seamless fallback
export const DEFAULT_FLAVORS: Flavor[] = [
  {
    id: "matcha_green_tea",
    name: "Uji Matcha",
    category: "ASIAN INSPIRED",
    description: "Authentic Kyoto Uji matcha cream with an earthy and sweet profile.",
    image: "/images/tumu/flavour_v3_04_matcha_green_tea.png",
    color: "bg-[#98FF98]",
    textColor: "text-[#1A2E44]",
    tag: "Asian Inspired",
    tagBg: "bg-[#1A2E44]",
    tagText: "text-white",
    display_order: 1,
    is_active: true
  },
  {
    id: "vanilla",
    name: "Tokyo Vanilla Cloud",
    category: "CLASSIC",
    description: "Classic Madagascar vanilla bean folded into rich Hokkaido cream.",
    image: "/images/tumu/flavour_v3_02_vanilla.png",
    color: "bg-white",
    textColor: "text-[#1A2E44]",
    tag: "Classic",
    tagBg: "bg-[#1A2E44]",
    tagText: "text-white",
    display_order: 2,
    is_active: true
  },
  {
    id: "pistachio_crunch",
    name: "Pistachio Royale",
    category: "SIGNATURE",
    description: "Roasted Bronte pistachios blended for nutty perfection with a crunchy finish.",
    image: "/images/tumu/flavour_v3_08_pistachio_crunch.png",
    color: "bg-[#93C572]",
    textColor: "text-[#1A2E44]",
    tag: "Signature",
    tagBg: "bg-[#1A2E44]",
    tagText: "text-white",
    display_order: 3,
    is_active: true
  },
  {
    id: "strawberry_bliss",
    name: "Strawberry Crush",
    category: "FRUIT BLENDS",
    description: "Sweet Japanese strawberries folded into light and velvety whipped cream.",
    image: "/images/tumu/flavour_v3_05_strawberry_bliss.png",
    color: "bg-[#FF9999]",
    textColor: "text-[#1A2E44]",
    tag: "Fruit Blends",
    tagBg: "bg-[#1A2E44]",
    tagText: "text-white",
    display_order: 4,
    is_active: true
  },
  {
    id: "dark_chocolate",
    name: "Cacao Noir",
    category: "CLASSIC",
    description: "Single-origin cocoa blend with rich bittersweet velvety cream.",
    image: "/images/tumu/flavour_v3_01_dark_chocolate.png",
    color: "bg-[#3D1C00]",
    textColor: "text-white",
    tag: "Bestseller",
    tagBg: "bg-white",
    tagText: "text-[#3D1C00]",
    display_order: 5,
    is_active: true
  },
  {
    id: "tiramisu_indulgence",
    name: "Dolce Tiramisu",
    category: "SIGNATURE",
    description: "Espresso-soaked savoiardi flavour with mascarpone cream and cocoa dust.",
    image: "/images/tumu/flavour_v3_07_tiramisu_indulgence.png",
    color: "bg-[#C68E17]",
    textColor: "text-white",
    tag: "Signature",
    tagBg: "bg-white",
    tagText: "text-[#C68E17]",
    display_order: 6,
    is_active: true
  },
  {
    id: "mango_sol",
    name: "Mango Sol",
    category: "FRUIT BLENDS",
    description: "Sun-ripened tropical mango puree swirled into refreshing cream.",
    image: "/images/tumu/flavour_v2_new_mango.png",
    color: "bg-[#FFE066]",
    textColor: "text-[#1A2E44]",
    tag: "Fruit Blends",
    tagBg: "bg-[#1A2E44]",
    tagText: "text-white",
    display_order: 7,
    is_active: true
  },
  {
    id: "biscoff_velvet",
    name: "Biscoff Velvet",
    category: "SIGNATURE",
    description: "Iconic caramelized biscuit butter topped with crushed crunchy Biscoff.",
    image: "/images/tumu/flavour_v3_03_lotus_biscoff.png",
    color: "bg-[#D35400]",
    textColor: "text-white",
    tag: "Signature",
    tagBg: "bg-white",
    tagText: "text-[#D35400]",
    display_order: 8,
    is_active: true
  }
];

export const DEFAULT_LOCATIONS: StoreLocation[] = [
  {
    id: "tumu-shibuya",
    name: "TUMU Shibuya Flagship",
    city: "Tokyo",
    country: "Japan",
    address: "21-1 Udagawacho, Shibuya City, Tokyo 150-0042",
    phone: "+81 3-5456-7890",
    opening_hours: "Daily: 10:00 AM – 10:00 PM",
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=Shibuya+Crossing+Tokyo",
    latitude: 35.6595,
    longitude: 139.7005,
    image: "/images/tumu/franchise_new_1.jpg",
    status: "Open Now",
    is_active: true,
    display_order: 1
  },
  {
    id: "tumu-ginza",
    name: "TUMU Ginza Six Mall",
    city: "Tokyo",
    country: "Japan",
    address: "6-10-1 Ginza, Chuo City, Tokyo 104-0061",
    phone: "+81 3-6263-8888",
    opening_hours: "Daily: 10:30 AM – 8:30 PM",
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=Ginza+Six+Tokyo",
    latitude: 35.6696,
    longitude: 139.7644,
    image: "/images/tumu/franchise_new_2.jpg",
    status: "Open Now",
    is_active: true,
    display_order: 2
  },
  {
    id: "tumu-marina-bay",
    name: "TUMU Marina Bay Sands Kiosk",
    city: "Singapore",
    country: "Singapore",
    address: "10 Bayfront Ave, #B2-K12 The Shoppes, Singapore 018956",
    phone: "+65 6688 8868",
    opening_hours: "Mon – Sun: 10:00 AM – 11:00 PM",
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=Marina+Bay+Sands+Singapore",
    latitude: 1.2847,
    longitude: 103.8610,
    image: "/images/tumu/franchise_kiosk_cyan.jpg",
    status: "Open Now",
    is_active: true,
    display_order: 3
  },
  {
    id: "tumu-dubai-mall",
    name: "TUMU The Dubai Mall",
    city: "Dubai",
    country: "UAE",
    address: "Financial Centre Rd, Downtown Dubai - Level 1 Near Ice Rink",
    phone: "+971 4 362 7500",
    opening_hours: "Daily: 10:00 AM – Midnight",
    google_maps_url: "https://www.google.com/maps/search/?api=1&query=The+Dubai+Mall+Downtown+Dubai",
    latitude: 25.1972,
    longitude: 55.2744,
    image: "/images/tumu/franchise_new_3.jpg",
    status: "Coming Soon",
    is_active: true,
    display_order: 4
  }
];

export function extractFlavorHex(color?: string): string {
  if (!color) return "#FFFFFF";
  const trimmed = color.trim();
  if (/^#[0-9a-fA-F]{3,8}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/bg-\[(#[0-9a-fA-F]{3,8})\]/);
  if (match) return match[1];
  if (trimmed === "bg-white") return "#FFFFFF";
  return "#FFFFFF";
}

export function isLightHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  const full = clean.length === 3
    ? clean.split("").map((c) => c + c).join("")
    : clean.padEnd(6, "F").slice(0, 6);
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58;
}

function normalizeFlavor(row: any): Flavor {
  const color = row.color || "bg-white";
  const hex = extractFlavorHex(color);
  const light = isLightHex(hex);
  return {
    ...row,
    color,
    textColor: row.textColor || row.text_color || (light ? "text-[#1A2E44]" : "text-white"),
    tagBg: row.tagBg || row.tag_bg || (light ? "bg-[#1A2E44]" : "bg-white"),
    tagText: row.tagText || row.tag_text || (light ? "text-white" : "text-[#1A2E44]"),
  };
}

// Helper Fetch Functions
export async function fetchFlavors(): Promise<Flavor[]> {
  if (!supabase) return DEFAULT_FLAVORS;

  try {
    const { data, error } = await supabase
      .from("flavors")
      .select("*")
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return DEFAULT_FLAVORS;
    }
    return data.filter((f: any) => f.is_active !== false).map(normalizeFlavor);
  } catch (err) {
    console.error("Failed to fetch flavors from Supabase, using defaults:", err);
    return DEFAULT_FLAVORS;
  }
}

export async function fetchAllFlavorsAdmin(): Promise<Flavor[]> {
  if (!supabase) return DEFAULT_FLAVORS;

  try {
    const { data, error } = await supabase
      .from("flavors")
      .select("*")
      .order("display_order", { ascending: true });

    if (error || !data) {
      return DEFAULT_FLAVORS;
    }
    return data.map(normalizeFlavor);
  } catch (err) {
    console.error("Failed to fetch admin flavors:", err);
    return DEFAULT_FLAVORS;
  }
}

export async function fetchLocations(): Promise<StoreLocation[]> {
  if (!supabase) return DEFAULT_LOCATIONS;

  try {
    const { data, error } = await supabase
      .from("locations")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return DEFAULT_LOCATIONS;
    }
    return data as StoreLocation[];
  } catch (err) {
    console.error("Failed to fetch locations from Supabase, using defaults:", err);
    return DEFAULT_LOCATIONS;
  }
}

export async function fetchAllLocationsAdmin(): Promise<StoreLocation[]> {
  if (!supabase) return DEFAULT_LOCATIONS;

  try {
    const { data, error } = await supabase
      .from("locations")
      .select("*")
      .order("display_order", { ascending: true });

    if (error || !data) {
      return DEFAULT_LOCATIONS;
    }
    return data as StoreLocation[];
  } catch (err) {
    console.error("Failed to fetch admin locations:", err);
    return DEFAULT_LOCATIONS;
  }
}

function slugifyId(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function fetchFillingCollections(): Promise<FillingCollection[] | null> {
  if (!supabase) return null;

  try {
    const [{ data: cols, error: colErr }, { data: items, error: itemErr }] = await Promise.all([
      supabase
        .from("filling_collections")
        .select("*")
        .order("display_order", { ascending: true }),
      supabase
        .from("fillings")
        .select("*")
        .order("display_order", { ascending: true }),
    ]);

    if (colErr || itemErr || !cols || cols.length === 0) {
      return null;
    }

    return cols
      .filter((c: any) => c.is_active !== false)
      .map((col: any) => ({
        id: col.id,
        title: col.title,
        subtitle: col.subtitle || "",
        card_variant: col.card_variant || "translucent",
        bg_color: col.bg_color || "",
        display_order: col.display_order,
        is_active: col.is_active,
        items: (items || [])
          .filter((it: any) => it.collection_id === col.id && it.is_active !== false)
          .map((it: any) => ({
            id: it.id,
            collection_id: it.collection_id,
            name: it.name,
            description: it.description || "",
            swatch_hex: it.swatch_hex || "#FDE67B",
            display_order: it.display_order,
            is_active: it.is_active,
          })),
      }));
  } catch (err) {
    console.error("Failed to fetch filling collections from Supabase:", err);
    return null;
  }
}

export async function syncFillingCollectionsToSupabase(
  collections: FillingCollection[]
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: "Supabase not configured" };

  try {
    const colRows = collections.map((col, idx) => ({
      id: col.id || slugifyId(col.title) || `col_${idx + 1}`,
      title: col.title,
      subtitle: col.subtitle || "",
      card_variant:
        col.card_variant ||
        (col.id === "arabian" ? "blue" : col.id === "desi" || col.id === "indian" ? "teal" : "translucent"),
      bg_color: col.bg_color || "",
      display_order: idx + 1,
      is_active: col.is_active !== false,
      updated_at: new Date().toISOString(),
    }));

    const colIds = colRows.map((c) => c.id);

    // Upsert collections
    if (colRows.length > 0) {
      const { error: colErr } = await supabase
        .from("filling_collections")
        .upsert(colRows, { onConflict: "id" });
      if (colErr) return { ok: false, error: colErr.message };
    }

    // Remove collections that were deleted in CMS
    const { data: existingCols } = await supabase.from("filling_collections").select("id");
    if (existingCols) {
      const removedColIds = existingCols.map((c: any) => c.id).filter((id: string) => !colIds.includes(id));
      if (removedColIds.length > 0) {
        await supabase.from("filling_collections").delete().in("id", removedColIds);
      }
    }

    // Build filling rows with unique IDs
    const usedIds = new Set<string>();
    const fillingRows: any[] = [];
    collections.forEach((col, colIdx) => {
      const cid = colRows[colIdx].id;
      (col.items || []).forEach((item, itemIdx) => {
        let fid = item.id || slugifyId(item.name) || `${cid}_${itemIdx + 1}`;
        if (usedIds.has(fid)) {
          fid = `${cid}_${fid}_${itemIdx + 1}`;
        }
        usedIds.add(fid);
        fillingRows.push({
          id: fid,
          collection_id: cid,
          name: item.name,
          description: item.description || "",
          swatch_hex: item.swatch_hex || "#FDE67B",
          display_order: itemIdx + 1,
          is_active: item.is_active !== false,
          updated_at: new Date().toISOString(),
        });
      });
    });

    if (fillingRows.length > 0) {
      const { error: fillErr } = await supabase
        .from("fillings")
        .upsert(fillingRows, { onConflict: "id" });
      if (fillErr) return { ok: false, error: fillErr.message };
    }

    const activeFillingIds = fillingRows.map((f) => f.id);
    const { data: existingFillings } = await supabase.from("fillings").select("id");
    if (existingFillings) {
      const removedFillingIds = existingFillings
        .map((f: any) => f.id)
        .filter((id: string) => !activeFillingIds.includes(id));
      if (removedFillingIds.length > 0) {
        await supabase.from("fillings").delete().in("id", removedFillingIds);
      }
    }

    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err?.message || "Failed to sync fillings" };
  }
}

export async function fetchFaqs(): Promise<FaqDbItem[] | null> {
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from("faqs")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return null;
    return data as FaqDbItem[];
  } catch {
    return null;
  }
}

export async function fetchAllFaqsAdmin(): Promise<FaqDbItem[] | null> {
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from("faqs")
      .select("*")
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return null;
    return data as FaqDbItem[];
  } catch {
    return null;
  }
}

export async function submitInquiry(inquiry: InquiryItem): Promise<boolean> {
  if (!supabase) return false;

  try {
    const { error } = await supabase.from("inquiries").insert({
      type: inquiry.type,
      name: inquiry.name,
      email: inquiry.email || null,
      phone: inquiry.phone || null,
      company: inquiry.company || null,
      location: inquiry.location || null,
      interest_or_format: inquiry.interest_or_format || null,
      message: inquiry.message || null,
      status: "new",
    });
    return !error;
  } catch {
    return false;
  }
}

export async function fetchInquiriesAdmin(): Promise<InquiryItem[]> {
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data) return [];
    return data as InquiryItem[];
  } catch {
    return [];
  }
}
