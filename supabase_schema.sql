-- ========================================================
-- TUMU UAE (tumu.ae) - COMPLETE SUPABASE CMS SCHEMA & SEEDS
-- Execute this script in your UAE Supabase SQL Editor.
-- Idempotent: safe to run on a fresh or existing project.
-- ========================================================

-- ────────────────────────────────────────────────────────
-- 1. OUTER CRUST FLAVORS TABLE (8 Signature Outer Crusts)
-- ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.flavors (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'CLASSIC',
  description TEXT,
  image TEXT NOT NULL,
  color TEXT DEFAULT 'bg-white',
  text_color TEXT DEFAULT 'text-[#1A2E44]',
  tag TEXT,
  tag_bg TEXT DEFAULT 'bg-[#1A2E44]',
  tag_text TEXT DEFAULT 'text-white',
  display_order INTEGER DEFAULT 1,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.flavors
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL;

-- ────────────────────────────────────────────────────────
-- 2. CREAM FILLING COLLECTIONS & FILLINGS TABLES (5 Groups, 34 Fillings)
-- ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.filling_collections (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT DEFAULT '',
  card_variant TEXT NOT NULL DEFAULT 'translucent', -- 'translucent' | 'blue' | 'teal'
  bg_color TEXT DEFAULT '',
  display_order INTEGER DEFAULT 1,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.fillings (
  id TEXT PRIMARY KEY,
  collection_id TEXT NOT NULL REFERENCES public.filling_collections(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  swatch_hex TEXT DEFAULT '#FDE67B',
  display_order INTEGER DEFAULT 1,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_fillings_collection_id ON public.fillings(collection_id);

-- ────────────────────────────────────────────────────────
-- 3. STORE LOCATIONS TABLE (UAE Default)
-- ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.locations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  address TEXT NOT NULL,
  country TEXT DEFAULT 'UAE',
  phone TEXT,
  opening_hours TEXT,
  google_maps_url TEXT NOT NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  image TEXT,
  status TEXT DEFAULT 'Open Now',
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.locations
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL;
ALTER TABLE public.locations
  ALTER COLUMN country SET DEFAULT 'UAE';

-- ────────────────────────────────────────────────────────
-- 4. SEO & META TAGS TABLE (Per-Page Metadata, OG, Canonical)
-- ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.seo_pages (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  meta_title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  meta_keywords TEXT DEFAULT '',
  canonical_url TEXT NOT NULL,
  og_title TEXT DEFAULT '',
  og_description TEXT DEFAULT '',
  og_image TEXT DEFAULT '/images/tumu/hero_turquoise.png',
  robots TEXT DEFAULT 'index, follow',
  display_order INTEGER DEFAULT 1,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ────────────────────────────────────────────────────────
-- 5. CMS DATA TABLE (Site Content & SEO JSON Store for /api/cms)
-- ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.cms_data (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ────────────────────────────────────────────────────────
-- 6. FAQS TABLE (FAQ Manager)
-- ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.faqs (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL DEFAULT 'Product & Concept',
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  display_order INTEGER DEFAULT 1,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ────────────────────────────────────────────────────────
-- 7. INQUIRIES TABLE (Contact, Franchise & Catering Leads)
-- ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL DEFAULT 'contact', -- 'contact' | 'franchise' | 'catering'
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  company TEXT,
  location TEXT,
  interest_or_format TEXT,
  message TEXT,
  status TEXT DEFAULT 'new', -- 'new' | 'contacted' | 'archived'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ────────────────────────────────────────────────────────
-- 8. SCHEMA & TABLE GRANTS FOR SUPABASE ROLES
-- Required for anon / sb_publishable_... API access alongside RLS
-- ────────────────────────────────────────────────────────
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  public.flavors,
  public.filling_collections,
  public.fillings,
  public.locations,
  public.seo_pages,
  public.cms_data,
  public.faqs,
  public.inquiries
TO anon, authenticated, service_role;

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;

-- ────────────────────────────────────────────────────────
-- 9. ROW LEVEL SECURITY (RLS) & POLICIES
-- ────────────────────────────────────────────────────────
ALTER TABLE public.flavors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.filling_collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fillings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seo_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Flavors
DROP POLICY IF EXISTS "Public can view active flavors" ON public.flavors;
CREATE POLICY "Public can view active flavors" ON public.flavors FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow all modifications for flavors" ON public.flavors;
CREATE POLICY "Allow all modifications for flavors" ON public.flavors FOR ALL USING (true) WITH CHECK (true);

-- Filling Collections
DROP POLICY IF EXISTS "Public can view filling collections" ON public.filling_collections;
CREATE POLICY "Public can view filling collections" ON public.filling_collections FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow all modifications for filling_collections" ON public.filling_collections;
CREATE POLICY "Allow all modifications for filling_collections" ON public.filling_collections FOR ALL USING (true) WITH CHECK (true);

-- Fillings
DROP POLICY IF EXISTS "Public can view fillings" ON public.fillings;
CREATE POLICY "Public can view fillings" ON public.fillings FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow all modifications for fillings" ON public.fillings;
CREATE POLICY "Allow all modifications for fillings" ON public.fillings FOR ALL USING (true) WITH CHECK (true);

-- Locations
DROP POLICY IF EXISTS "Public can view active locations" ON public.locations;
CREATE POLICY "Public can view active locations" ON public.locations FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow all modifications for locations" ON public.locations;
CREATE POLICY "Allow all modifications for locations" ON public.locations FOR ALL USING (true) WITH CHECK (true);

-- SEO Pages
DROP POLICY IF EXISTS "Public can view seo_pages" ON public.seo_pages;
CREATE POLICY "Public can view seo_pages" ON public.seo_pages FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow all modifications for seo_pages" ON public.seo_pages;
CREATE POLICY "Allow all modifications for seo_pages" ON public.seo_pages FOR ALL USING (true) WITH CHECK (true);

-- CMS Data
DROP POLICY IF EXISTS "Public can view cms_data" ON public.cms_data;
CREATE POLICY "Public can view cms_data" ON public.cms_data FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow all modifications for cms_data" ON public.cms_data;
CREATE POLICY "Allow all modifications for cms_data" ON public.cms_data FOR ALL USING (true) WITH CHECK (true);

-- FAQs
DROP POLICY IF EXISTS "Public can view faqs" ON public.faqs;
CREATE POLICY "Public can view faqs" ON public.faqs FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow all modifications for faqs" ON public.faqs;
CREATE POLICY "Allow all modifications for faqs" ON public.faqs FOR ALL USING (true) WITH CHECK (true);

-- Inquiries
DROP POLICY IF EXISTS "Public can submit inquiries" ON public.inquiries;
CREATE POLICY "Public can submit inquiries" ON public.inquiries FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow all modifications for inquiries" ON public.inquiries;
CREATE POLICY "Allow all modifications for inquiries" ON public.inquiries FOR ALL USING (true) WITH CHECK (true);

-- ────────────────────────────────────────────────────────
-- 9. SUPABASE STORAGE BUCKET FOR UPLOADED IMAGES
-- ────────────────────────────────────────────────────────
INSERT INTO storage.buckets (id, name, public)
VALUES ('tumu-media', 'tumu-media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read tumu-media" ON storage.objects;
CREATE POLICY "Public read tumu-media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'tumu-media');

DROP POLICY IF EXISTS "Allow upload tumu-media" ON storage.objects;
CREATE POLICY "Allow upload tumu-media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'tumu-media');

DROP POLICY IF EXISTS "Allow update tumu-media" ON storage.objects;
CREATE POLICY "Allow update tumu-media"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'tumu-media');

DROP POLICY IF EXISTS "Allow delete tumu-media" ON storage.objects;
CREATE POLICY "Allow delete tumu-media"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'tumu-media');

-- ────────────────────────────────────────────────────────
-- 10. SEED DATA: 8 UAE OUTER CRUST FLAVORS
-- ────────────────────────────────────────────────────────
INSERT INTO public.flavors (id, name, category, description, image, color, text_color, tag, tag_bg, tag_text, display_order, is_active)
VALUES
  ('matcha_green_tea', 'Uji Matcha', 'ASIAN INSPIRED', 'Authentic Kyoto Uji matcha cream with an earthy and sweet profile.', '/images/tumu/flavour_v3_04_matcha_green_tea.png', 'bg-[#98FF98]', 'text-[#1A2E44]', 'Asian Inspired', 'bg-[#1A2E44]', 'text-white', 1, true),
  ('vanilla', 'Tokyo Vanilla Cloud', 'CLASSIC', 'Classic Madagascar vanilla bean folded into rich Hokkaido cream.', '/images/tumu/flavour_v3_02_vanilla.png', 'bg-white', 'text-[#1A2E44]', 'Classic', 'bg-[#1A2E44]', 'text-white', 2, true),
  ('pistachio_crunch', 'Pistachio Royale', 'SIGNATURE', 'Roasted Bronte pistachios blended for nutty perfection with a crunchy finish.', '/images/tumu/flavour_v3_08_pistachio_crunch.png', 'bg-[#93C572]', 'text-[#1A2E44]', 'Signature', 'bg-[#1A2E44]', 'text-white', 3, true),
  ('strawberry_bliss', 'Strawberry Crush', 'FRUIT BLENDS', 'Sweet Japanese strawberries folded into light and velvety whipped cream.', '/images/tumu/flavour_v3_05_strawberry_bliss.png', 'bg-[#FF9999]', 'text-[#1A2E44]', 'Fruit Blends', 'bg-[#1A2E44]', 'text-white', 4, true),
  ('dark_chocolate', 'Cacao Noir', 'CLASSIC', 'Single-origin cocoa blend with rich bittersweet velvety cream.', '/images/tumu/flavour_v3_01_dark_chocolate.png', 'bg-[#3D1C00]', 'text-white', 'Bestseller', 'bg-white', 'text-[#3D1C00]', 5, true),
  ('tiramisu_indulgence', 'Dolce Tiramisu', 'SIGNATURE', 'Espresso-soaked savoiardi flavour with mascarpone cream and cocoa dust.', '/images/tumu/flavour_v3_07_tiramisu_indulgence.png', 'bg-[#C68E17]', 'text-white', 'Signature', 'bg-white', 'text-[#C68E17]', 6, true),
  ('mango_sol', 'Mango Sol', 'FRUIT BLENDS', 'Sun-ripened tropical mango puree swirled into refreshing cream.', '/images/tumu/flavour_v2_new_mango.png', 'bg-[#FFE066]', 'text-[#1A2E44]', 'Fruit Blends', 'bg-[#1A2E44]', 'text-white', 7, true),
  ('biscoff_velvet', 'Biscoff Velvet', 'SIGNATURE', 'Iconic caramelized biscuit butter topped with crushed crunchy Biscoff.', '/images/tumu/flavour_v3_03_lotus_biscoff.png', 'bg-[#D35400]', 'text-white', 'Signature', 'bg-white', 'text-[#D35400]', 8, true)
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────
-- 11. SEED DATA: 5 FILLING COLLECTIONS & 34 UAE FILLINGS
-- ────────────────────────────────────────────────────────
INSERT INTO public.filling_collections (id, title, subtitle, card_variant, bg_color, display_order, is_active)
VALUES
  ('classic', 'CLASSIC COLLECTION', 'Timeless Japanese & European Creams', 'translucent', '', 1, true),
  ('signature', 'SIGNATURE CREATIONS', 'Decadent & Globally Celebrated Recipes', 'translucent', '', 2, true),
  ('artisan', 'ARTISAN SELECTION', 'Specialty Nuts, Truffles & Kyoto Botanicals', 'translucent', '', 3, true),
  ('arabian', 'THE ARABIAN COLLECTION', 'Middle Eastern Heritage, Karak & Date Delicacies', 'blue', '#3B97CA', 4, true),
  ('desi', 'DESI INSPIRATIONS', 'Royal Saffron, Aromatic Rose & Heritage Sweets', 'teal', '#5CBEB3', 5, true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.fillings (id, collection_id, name, description, swatch_hex, display_order, is_active)
VALUES
  -- Classic Collection (6)
  ('original-custard', 'classic', 'Original Custard', 'Golden Japanese custard cream with a velvety, comforting finish.', '#F7C844', 1, true),
  ('madagascar-vanilla', 'classic', 'Madagascar Vanilla', 'Rich Hokkaido cream infused with aromatic Madagascar bourbon vanilla beans.', '#F2E7D0', 2, true),
  ('belgian-chocolate', 'classic', 'Belgian Chocolate', 'Silky whipped cream folded with melted single-origin Belgian cocoa.', '#5E3A24', 3, true),
  ('strawberry-cream', 'classic', 'Strawberry Cream', 'Sweet, tangy Japanese strawberry puree swirled into cloud-soft cream.', '#F27A9B', 4, true),
  ('sea-salt-caramel', 'classic', 'Sea Salt Caramel', 'Slow-simmered buttery caramel balanced with sea salt flakes.', '#C87A28', 5, true),
  ('pistachio-praline', 'classic', 'Pistachio Praline', 'Roasted Mediterranean pistachios stone-ground into a nutty, smooth paste.', '#8CAE68', 6, true),

  -- Signature Creations (9)
  ('dark-cacao', 'signature', 'Dark Cacao', 'Intense 70% bittersweet dark cocoa cream for deep chocolate lovers.', '#301E17', 1, true),
  ('lotus-biscoff-crumble', 'signature', 'Lotus Biscoff Crumble', 'Spiced Belgian caramelized biscuit cream with crunchy cookie crumbles.', '#B86227', 2, true),
  ('lotus-caramel', 'signature', 'Lotus Caramel', 'Decadent fusion of Biscoff spread and golden cooked caramel ribbons.', '#B25B1F', 3, true),
  ('tiramisu-italiano', 'signature', 'Tiramisu Italiano', 'Espresso-soaked savoiardi flavor with sweet Italian mascarpone cream.', '#6E5039', 4, true),
  ('hazelnut-dulcey', 'signature', 'Hazelnut Dulcey', 'Roasted Piedmont hazelnuts blended with toasted blonde chocolate cream.', '#AF7744', 5, true),
  ('alphonso-mango', 'signature', 'Alphonso Mango', 'Sun-ripened Ratnagiri Alphonso mango nectar whipped into silky cream.', '#FFAA1D', 6, true),
  ('nutella-supreme', 'signature', 'Nutella Supreme', 'Generously loaded roasted hazelnut and cocoa spread folded into filling.', '#4E2A1E', 7, true),
  ('kinder-bueno-bliss', 'signature', 'Kinder Bueno Bliss', 'Crispy wafer and creamy hazelnut milk chocolate filling.', '#B67E56', 8, true),
  ('snickers-temptation', 'signature', 'Snickers Temptation', 'Roasted crunchy peanuts, gooey caramel, and milk chocolate dream.', '#472818', 9, true),

  -- Artisan Selection (5)
  ('pistachio-kunafa', 'artisan', 'Pistachio Kunafa', 'Crispy butter-toasted kataifi kunafa layered with emerald pistachio cream.', '#789849', 1, true),
  ('persian-pistachio', 'artisan', 'Persian Pistachio', 'Rare aromatic Persian green pistachios with delicate floral undertones.', '#5E8752', 2, true),
  ('kyoto-matcha', 'artisan', 'Kyoto Matcha', 'First-harvest ceremonial Uji green tea from Kyoto with deep umami sweetness.', '#3E6333', 3, true),
  ('ferrero-rocher', 'artisan', 'Ferrero Rocher', 'Whole roasted hazelnuts, wafer crisp, and velvety chocolate praline.', '#5E3A24', 4, true),
  ('raffaello-coconut', 'artisan', 'Raffaello Coconut', 'Silky white chocolate almond cream rolled in fine toasted coconut snow.', '#E5DFD4', 5, true),

  -- The Arabian Collection (7)
  ('bahrain-halwa', 'arabian', 'Bahrain Halwa', 'Warm spiced Bahraini halwa infused with saffron, cardamom, and toasted nuts.', '#A64B2A', 1, true),
  ('omani-halwa', 'arabian', 'Omani Halwa', 'Traditional Gulf spices with rosewater, saffron, and caramelized cardamom.', '#934E24', 2, true),
  ('emirati-karak', 'arabian', 'Emirati Karak', 'Velvety spiced chai cream brewed with cardamom, black tea, and evaporated milk.', '#C48A5A', 3, true),
  ('dhibs-and-asal', 'arabian', 'Dhibs & Asal', 'Rich Emirati date syrup swirled with golden wildflower honey into silky cream.', '#7A451D', 4, true),
  ('rose-pistachio', 'arabian', 'Rose Pistachio', 'Fragrant Damask rose cream studded with roasted green pistachio nibs.', '#D97B93', 5, true),
  ('luqaimat-dhibs', 'arabian', 'Luqaimat Dhibs', 'Golden crispy dumpling-inspired cream glazed with aromatic date molasses and sesame.', '#B56A24', 6, true),
  ('saudi-qahwa', 'arabian', 'Saudi Qahwa', 'Lightly roasted Arabic coffee infused with green cardamom and saffron threads.', '#9A7B4F', 7, true),

  -- Desi Inspirations (7)
  ('banarasi-paan', 'desi', 'Banarasi Paan', 'Fragrant sweet betel leaf infused with gulkand rose jam and exotic spices.', '#306B48', 1, true),
  ('gulab-jamun', 'desi', 'Gulab Jamun', 'Warm cardamom-infused mawa cream with sweet rose syrup drizzle notes.', '#8B4520', 2, true),
  ('kesar-pista-royale', 'desi', 'Kesar Pista Royale', 'Royal Kashmiri saffron strands steeped in rich cream with crushed pistachios.', '#E28E14', 3, true),
  ('madras-filter-coffee', 'desi', 'Madras Filter Coffee', 'Authentic South Indian dark chicory roasted brew whipped into coffee cream.', '#503322', 4, true),
  ('nawabi-falooda', 'desi', 'Nawabi Falooda', 'Silky rose-milk cream layered with sweet basil seed and royal kulfi notes.', '#E882A4', 5, true),
  ('kashmiri-kahwa', 'desi', 'Kashmiri Kahwa', 'Aromatic green tea infused with saffron, cinnamon, cardamom, and crushed almonds.', '#C9963B', 6, true),
  ('kerala-palada-payasam', 'desi', 'Kerala Palada Payasam', 'Slow-simmered caramelized milk pudding cream with delicate cardamom warmth.', '#DFB88C', 7, true)
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────
-- 12. SEED DATA: UAE SEO & META TAGS (8 Pages)
-- ────────────────────────────────────────────────────────
INSERT INTO public.seo_pages (id, slug, name, meta_title, meta_description, meta_keywords, canonical_url, og_title, og_description, og_image, robots, display_order)
VALUES
  ('home', '/', 'Home Page', 'TUMU UAE | Japanese Cream-Filled Crispy Desserts', 'Experience authentic Japanese desserts in UAE. TUMU specializes in golden crispy cream-filled dessert sticks freshly baked and piped with smooth, chilled cream. Visit our Japanese dessert shop Dubai or explore dessert franchise UAE opportunities.', 'Japanese desserts in UAE, Japanese cream desserts, Crispy cream-filled desserts, Japanese dessert shop Dubai, Matcha desserts UAE, Dessert franchise UAE, TUMU UAE, TUMU Dubai', 'https://tumu.ae/', 'TUMU UAE | Japanese Cream-Filled Crispy Desserts', 'Authentic Japanese desserts in UAE. Freshly baked crispy pastry sticks filled with chilled, smooth cream in Dubai.', '/images/tumu/hero_turquoise.png', 'index, follow', 1),
  ('flavours', '/flavours', 'Our Flavours', 'Our Flavours | Japanese Cream Desserts & Matcha in UAE', 'Explore TUMU''s authentic Japanese cream desserts and matcha desserts in UAE. Handcrafted crispy cream-filled pastry sticks filled with Uji Matcha, Madagascar Vanilla, and Belgian Chocolate.', 'Japanese cream desserts, Matcha desserts UAE, Japanese desserts in UAE, Crispy cream-filled desserts, TUMU flavours, Dubai matcha pastry', 'https://tumu.ae/flavours', 'Our Flavours | TUMU UAE - Japanese Cream & Matcha Desserts', 'Handcrafted crispy cream-filled dessert sticks. Discover our signature Uji Matcha, Madagascar Vanilla, and specialty Japanese flavours in UAE.', '/images/tumu/flavour_v3_04_matcha_green_tea.png', 'index, follow', 2),
  ('our-story', '/our-story', 'Our Story', 'Our Story | Authentic Japanese Desserts in UAE & Dubai', 'Learn the story of TUMU UAE. Crafting authentic Japanese cream desserts and crispy cream-filled desserts with Japanese pastry perfection, freshly baked daily in Dubai.', 'Japanese desserts in UAE, Japanese cream desserts, Crispy cream-filled desserts, Japanese dessert shop Dubai, TUMU story', 'https://tumu.ae/our-story', 'Our Story | TUMU UAE - Japanese Cream-Filled Crispy Desserts', 'A simple idea inspired by Japanese craft: turning classic pastry into an extraordinary crispy cream-filled dessert in the UAE.', '/images/tumu/story_section_1.png', 'index, follow', 3),
  ('locations', '/locations', 'Store Locations', 'Store Locations | Japanese Dessert Shop Dubai & UAE', 'Find your nearest TUMU Japanese dessert shop in Dubai and UAE. Visit our kiosks and boutiques for freshly baked crispy cream-filled desserts piped to order.', 'Japanese dessert shop Dubai, Japanese desserts in UAE, Crispy cream-filled desserts, Dubai dessert cafes, TUMU locations UAE', 'https://tumu.ae/locations', 'Store Locations | TUMU UAE - Japanese Dessert Shop Dubai', 'Find TUMU dessert shops across Dubai & UAE. Freshly baked crispy cream dessert sticks with interactive Google Maps navigation.', '/images/tumu/formats/outlet_storefront.jpg', 'index, follow', 4),
  ('franchise', '/franchise', 'Franchise', 'Dessert Franchise UAE | Partner with TUMU Japanese Desserts', 'Explore dessert franchise UAE opportunities with TUMU. Turnkey franchise formats: Mall Kiosks, Retail Outlets, and Food Trucks. High ROI, full training, and proprietary Japanese dessert supply chain.', 'Dessert franchise UAE, Japanese desserts in UAE, Japanese cream desserts, Crispy cream-filled desserts, Japanese dessert shop Dubai, TUMU franchise', 'https://tumu.ae/franchise', 'Dessert Franchise UAE | TUMU Japanese Cream Stick Concept', 'Join the fastest-growing Japanese dessert concept in the UAE. Turnkey setup, high gross margins, and proven mall kiosk & retail formats.', '/images/tumu/formats/kiosk_elevation.jpg', 'index, follow', 5),
  ('faq', '/faq', 'FAQs', 'FAQs | Japanese Desserts & Franchise Questions in UAE', 'Find answers to frequently asked questions about TUMU''s crispy cream-filled Japanese desserts, Halal ingredients, Dubai store locations, and dessert franchise opportunities in UAE.', 'Japanese desserts in UAE, Japanese cream desserts, Crispy cream-filled desserts, Japanese dessert shop Dubai, Matcha desserts UAE, Dessert franchise UAE, TUMU FAQ', 'https://tumu.ae/faq', 'FAQs | TUMU UAE - Japanese Desserts & Franchise Info', 'All your questions answered: halal certification, fresh baking process, Dubai stores, and franchise requirements in the UAE.', '/images/tumu/hero_turquoise.png', 'index, follow', 6),
  ('contact', '/contact', 'Contact Us', 'Contact Us | TUMU Japanese Desserts Dubai & UAE', 'Get in touch with TUMU UAE. Contact our team for guest inquiries, corporate catering, brand partnerships, and dessert franchise opportunities in Dubai and the UAE.', 'Contact TUMU, Japanese dessert shop Dubai, Japanese desserts in UAE, TUMU phone number, Dubai dessert headquarters', 'https://tumu.ae/contact', 'Contact Us | TUMU UAE - Japanese Cream-Filled Crispy Desserts', 'Connect with the TUMU UAE team for guest inquiries, catering events, and franchise questions in Dubai.', '/images/tumu/hero_turquoise.png', 'index, follow', 7),
  ('catering', '/catering', 'Events & Catering', 'Events & Catering | Live Japanese Dessert Station Dubai & UAE', 'Book TUMU live dessert catering for private parties, weddings, corporate summits, and celebrations across Dubai & UAE. Freshly baked crispy cream dessert sticks piped on-site.', 'Japanese dessert catering Dubai, Japanese desserts in UAE, live dessert station Dubai, corporate catering UAE, wedding dessert station UAE', 'https://tumu.ae/catering', 'Events & Catering | TUMU UAE - Live Japanese Dessert Bar', 'Bring the live TUMU experience to your next gathering. Freshly piped Japanese cream sticks for weddings, parties, and corporate events across UAE.', '/images/tumu/catering_hero_banner.png', 'index, follow', 8)
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────
-- 13. SEED DATA: UAE FAQS (9 Items)
-- ────────────────────────────────────────────────────────
INSERT INTO public.faqs (id, category, question, answer, display_order, is_active)
VALUES
  ('faq-1', 'Product & Concept', 'What makes TUMU''s crispy cream-filled desserts unique?', 'TUMU reinvents classic Japanese patisserie. Our proprietary sticks feature a crunchy almond and pearl sugar caramelized crust, baked fresh throughout the day and filled cold only when ordered. This creates an unforgettable contrast between a warm, crispy exterior and a silky, chilled cream interior.', 1, true),
  ('faq-2', 'Product & Concept', 'What are your signature Japanese cream desserts and flavours?', 'Our most popular flavours include Madagascar Vanilla Custard, Ceremonial Kyoto Uji Matcha, Rich Belgian Chocolate, Salted Caramel Crunch, Pistachio Praline, and seasonal specialties like Japanese Yuzu and Roasted Houjicha.', 2, true),
  ('faq-3', 'Product & Concept', 'Do you offer authentic Matcha desserts in the UAE?', 'Yes! Our matcha cream is crafted using 100% authentic ceremonial grade green tea sourced directly from Kyoto''s famed Uji region. It delivers the quintessential balance of rich umami, vibrant emerald color, and delicate earthy sweetness.', 3, true),
  ('faq-4', 'Ingredients & Dietary', 'Are TUMU ingredients Halal certified?', 'Yes, 100% of the ingredients, creams, and doughs used across all our UAE stores are strictly Halal certified, prepared without alcohol, gelatin, or animal shortening.', 4, true),
  ('faq-5', 'Ingredients & Dietary', 'How should I store TUMU pastry sticks and how long do they stay fresh?', 'We strongly recommend enjoying your TUMU stick within 15–20 minutes of purchase for peak crispy contrast. If saving for later, keep refrigerated at 4°C and consume within 24 hours. For maximum crunch, toast the exterior briefly in an air fryer or toaster oven for 60 seconds.', 5, true),
  ('faq-6', 'Store Locations & Delivery', 'Where can I find a TUMU Japanese dessert shop in Dubai or UAE?', 'TUMU operates flagship boutiques, mall kiosks, and mobile food trailers across premier shopping centers in Dubai and the UAE. Please visit our Store Locations page for real-time operating hours and Google Maps GPS navigation.', 6, true),
  ('faq-7', 'Store Locations & Delivery', 'Do you offer dessert catering for private events and corporate functions in the UAE?', 'Yes! Our live dessert catering team brings our custom mobile filling stations to weddings, birthdays, corporate summits, and cultural festivals across Dubai, Abu Dhabi, and the wider UAE. You can request a catering quote via our Events page.', 7, true),
  ('faq-8', 'Franchise & Expansion', 'How do I apply for a TUMU dessert franchise in the UAE or Middle East?', 'We offer comprehensive turnkey franchise partnerships across 3 flexible formats: Mall Kiosk (80–200 sq.ft.), Retail Outlet (250–600 sq.ft.), and Mobile Food Truck Trailer. Complete our franchise inquiry form on our Franchise page and our regional franchise director will connect with you within 24–48 hours.', 8, true),
  ('faq-9', 'Franchise & Expansion', 'What support does TUMU provide to UAE franchise partners?', 'We provide end-to-end support including turnkey architectural store design, custom Japanese convection ovens and filling machinery, direct proprietary ingredient supply chain, comprehensive staff pastry academy training, and continuous marketing support.', 9, true)
ON CONFLICT (id) DO NOTHING;

-- ────────────────────────────────────────────────────────
-- 14. OPTIONAL UAE STORE LOCATION EXAMPLE (Add yours via /admin -> Store Locations)
-- ────────────────────────────────────────────────────────
-- INSERT INTO public.locations (id, name, city, address, country, phone, opening_hours, google_maps_url, latitude, longitude, image, status, is_active, display_order)
-- VALUES
--   ('tumu-dubai-barsha', 'TUMU Al Barsha Flagship', 'Dubai', 'Al Barsha 1, Dubai, UAE', 'UAE', '+971 4 000 0000', 'Daily: 10:00 AM – Midnight', 'https://www.google.com/maps/search/?api=1&query=Al+Barsha+1+Dubai+UAE', 25.1124, 55.2006, '/images/tumu/formats/outlet_storefront.jpg', 'Open Now', true, 1)
-- ON CONFLICT (id) DO NOTHING;
