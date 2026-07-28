/*
# Create Uma General Mart database schema

## Overview
This migration creates the database for the Uma General Mart organic grocery
storefront. The app has no sign-in screen, so this is a single-tenant schema:
the product catalog and journal are intentionally public/shared data, and
newsletter subscriptions can be created by anyone visiting the site.

## 1. New Tables

### `products`
Stores the grocery catalog. Mirrors the hardcoded PRODUCTS array.
- `id` (text, primary key) — stable slug like 'p1', 'p2'.
- `name` (text, not null)
- `tagline` (text)
- `description` (text, not null)
- `long_description` (text)
- `price` (numeric(10,2), not null) — USD price.
- `category` (text, not null) — one of Produce / Pantry / Bakery / Beverages.
- `image_url` (text, not null)
- `gallery` (text[]) — optional additional image URLs.
- `features` (text[]) — bullet-point feature highlights.
- `created_at` (timestamptz, default now())

### `journal_articles`
Stores editorial/journal posts. Content is stored as structured JSON blocks
(paragraphs, blockquotes, poems) so the frontend can render rich layout.
- `id` (serial, primary key)
- `title` (text, not null)
- `date` (text, not null) — display date string e.g. "April 12, 2026".
- `excerpt` (text, not null)
- `image` (text, not null)
- `content` (jsonb, not null) — array of block objects.
- `created_at` (timestamptz, default now())

### `newsletter_subscribers`
Stores email signups from the footer newsletter form.
- `id` (uuid, primary key, default gen_random_uuid())
- `email` (text, unique, not null)
- `created_at` (timestamptz, default now())

## 2. Security (RLS)
- RLS enabled on all three tables.
- `products` and `journal_articles`: public read for anon + authenticated
  (USING (true) because the catalog is intentionally shared). Public INSERT
  is NOT enabled — only the database owner/admin edits the catalog.
- `newsletter_subscribers`: public INSERT only (anyone can subscribe). No
  SELECT/UPDATE/DELETE policy is granted to anon, so the subscriber list is
  not readable by the public.

## 3. Seed Data
- Inserts all 8 existing products.
- Inserts all 3 existing journal articles with content as JSON blocks.

## 4. Important Notes
1. This is a no-auth storefront; policies use `TO anon, authenticated` so the
   anon-key frontend can read the catalog and subscribe to the newsletter.
2. Catalog editing is not exposed via the anon key — it must be done through
   the Supabase dashboard or a service-role context.
3. Journal content uses a block schema: {"type":"paragraph","text":"..."},
   {"type":"blockquote","text":"..."}, {"type":"poem","variant":"light"|"dark",
   "lines":[...]}. The frontend renders these blocks into the existing layout.
*/

-- =========================================================
-- products
-- =========================================================
CREATE TABLE IF NOT EXISTS products (
  id text PRIMARY KEY,
  name text NOT NULL,
  tagline text,
  description text NOT NULL,
  long_description text,
  price numeric(10,2) NOT NULL,
  category text NOT NULL,
  image_url text NOT NULL,
  gallery text[],
  features text[],
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_products" ON products;
CREATE POLICY "public_read_products" ON products FOR SELECT
  TO anon, authenticated USING (true);

-- =========================================================
-- journal_articles
-- =========================================================
CREATE TABLE IF NOT EXISTS journal_articles (
  id serial PRIMARY KEY,
  title text NOT NULL,
  date text NOT NULL,
  excerpt text NOT NULL,
  image text NOT NULL,
  content jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE journal_articles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_journal_articles" ON journal_articles;
CREATE POLICY "public_read_journal_articles" ON journal_articles FOR SELECT
  TO anon, authenticated USING (true);

-- =========================================================
-- newsletter_subscribers
-- =========================================================
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_insert_subscribers" ON newsletter_subscribers;
CREATE POLICY "public_insert_subscribers" ON newsletter_subscribers FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- =========================================================
-- Seed: products
-- =========================================================
INSERT INTO products (id, name, tagline, description, long_description, price, category, image_url, gallery, features) VALUES
('p1', 'Organic Heirloom Tomatoes', 'Sun-ripened heritage.', 'Grown in biodynamic soil and harvested at peak ripeness. Intense, rich flavor with a delicate sun-warmed fragrance.', 'Our organic heirloom tomatoes are grown in mineral-rich, biodynamic soil on a family farm. Sourced from heritage seeds handed down through generations, these tomatoes are dry-farmed to concentrate their complex natural sugars. Picked carefully at dawn, they arrive at your kitchen with their deep, earthy fragrance fully intact—perfect for a simple caprese salad or rustic gazpacho.', 12, 'Produce', 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=1000', ARRAY['https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=1000','https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=1000'], ARRAY['Biodynamic Certified','Heritage Seeds','Dry-Farmed Concentration','Hand-picked at Dawn'])
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (id, name, tagline, description, long_description, price, category, image_url, gallery, features) VALUES
('p2', 'Wild Forest Berries', 'Foraged sweetness.', 'A hand-sorted selection of wild blackberries, mountain raspberries, and woodland blueberries.', 'Harvested from the shaded margins of pristine ancient forests, our wild berries are completely untouched by pesticides or commercial breeding. These wild berries are naturally lower in water content and significantly higher in flavor density and active antioxidants. They burst with an intensely rich, tart sweetness that cultivated varieties simply cannot match.', 16, 'Produce', 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=1000', ARRAY['https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=1000','https://images.unsplash.com/photo-1518635017498-87f514b751ba?auto=format&fit=crop&q=80&w=1000'], ARRAY['Wild Foraged','Naturally Antioxidant-Rich','Sustainably Harvested','Delivered Chilled'])
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (id, name, tagline, description, long_description, price, category, image_url, gallery, features) VALUES
('p3', 'Estate Cold-Pressed Olive Oil', 'Liquid gold.', 'Single-estate early-harvest extra virgin olive oil. Robust, peppery, with notes of fresh-cut herbs.', 'Crafted exclusively from early-harvest Koroneiki olives on a high-altitude, solar-powered estate. The olives are cold-pressed within two hours of mechanical harvesting to lock in maximum polyphenols and maintain an exceptionally low acidity level (under 0.2%). Features a vibrant, deep-emerald hue, herbaceous green tomato aromas, and a wonderfully sharp, peppery finish.', 42, 'Pantry', 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=1000', ARRAY['https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=1000','https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=1000'], ARRAY['Single-Estate Origin','Cold-Pressed < 2 Hours','High Polyphenol Count','Low Acidity (< 0.2%)'])
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (id, name, tagline, description, long_description, price, category, image_url, gallery, features) VALUES
('p4', 'Wildwood Hearth Sourdough', 'Slow fermentation, stone hearth.', 'Baked daily with stone-ground heirloom flour and a natural 50-year-old sourdough culture.', 'Our signature loaf is baked in a hand-built stone hearth. We source organic heritage wheat which is stone-ground on-site to preserve natural minerals, vitamins, and oils. Fermented slowly for 36 hours using our native sourdough starter, it boasts a deeply caramelized, bubbly crust, a complex, moist custard-like crumb, and an easily digestible gluten structure.', 9, 'Bakery', 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=1000', ARRAY['https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=1000','https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1000'], ARRAY['36-Hour Natural Rise','Stone-Ground Heritage Wheat','Hearth-Baked Daily','Easily Digestible'])
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (id, name, tagline, description, long_description, price, category, image_url, gallery, features) VALUES
('p5', 'Uji Ceremonial Matcha', 'Pure calm focus.', 'First-harvest, stone-ground green tea powder from shade-grown leaves in Uji, Japan.', 'Sourced directly from a multigenerational family farm in the misty hills of Uji, Kyoto. The tea bushes are carefully shade-grown under straw screens for 30 days prior to harvesting, multiplying L-theanine and chlorophyll levels. The finest tencha leaves are hand-sorted, gently de-stemmed, and stone-mill ground to a vibrant jade powder that brews into a sweet, creamy elixir with zero bitterness.', 38, 'Beverages', 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=1000', ARRAY['https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=1000','https://images.unsplash.com/photo-1582731252758-955d52cf53b4?auto=format&fit=crop&q=80&w=1000'], ARRAY['Uji Kyoto Origin','Spring First-Harvest','Shade-Grown 30 Days','Mill-Ground by Hand'])
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (id, name, tagline, description, long_description, price, category, image_url, gallery, features) VALUES
('p6', 'Raw Linden Forest Honey', 'Nectar of the canopy.', 'Unfiltered, cold-extracted honey harvested from remote organic linden reserves.', 'Harvested deep within dense linden forests, far from any urban or chemical agricultural influence. This rare raw honey is extracted completely cold without any pasteurization or heat treatment, preserving all original forest pollens, enzymes, and delicate medicinal properties. It presents a beautiful light amber color, an aromatic herbal body, and a clean finish.', 24, 'Pantry', 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=1000', ARRAY['https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=1000','https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=1000'], ARRAY['100% Raw & Unfiltered','Single-Forest Origin','Active Honey Enzymes','Cold-Extracted'])
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (id, name, tagline, description, long_description, price, category, image_url, gallery, features) VALUES
('p7', 'Artisanal Cultured Butter', 'Grass-fed, slow churned.', 'Cultured cream churned slowly to 84% butterfat. Exceptionally creamy with a light, tangy complexity.', 'Made from the cream of grass-fed heritage cows grazing on nutrient-rich wild pastures. The fresh cream is fermented with active probiotic cultures for 24 hours to develop its signature hazelnut aroma and rich complexity, then churned in small wooden drums. Molded and hand-wrapped, this butter contains 84% butterfat, giving it a silk-smooth mouthfeel and beautiful yellow color.', 14, 'Bakery', 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&q=80&w=1000', ARRAY['https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&q=80&w=1000'], ARRAY['Grass-Fed Cream','84% Butterfat','Probiotic Cultured','Traditional Drum Churned'])
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (id, name, tagline, description, long_description, price, category, image_url, gallery, features) VALUES
('p8', 'Sparkling Lavender botanical elixir', 'Pure botanic tranquility.', 'An effervescent brew infused with organic lavender, chamomile blossoms, and sweet lemon balm.', 'Brewed with pure alpine spring water and organic extracts of English lavender, roman chamomile, and lemon balm. This botanical elixir is designed to calm the nervous system and clear the mind. Lightly carbonated and sweetened with a touch of raw agave, it is the perfect non-alcoholic evening ritual or refreshing daytime coolant.', 18, 'Beverages', 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&q=80&w=1000', ARRAY['https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&q=80&w=1000'], ARRAY['Organic Botanical Blend','No Added Cane Sugar','Calming L-Theanine Infused','Non-Alcoholic'])
ON CONFLICT (id) DO NOTHING;

-- =========================================================
-- Seed: journal_articles
-- =========================================================
INSERT INTO journal_articles (title, date, excerpt, image, content) VALUES
('The Art of Slow Sourdough', 'April 12, 2026', 'Why natural wild yeast and heritage grains are crucial for restoring both gut health and sensory peace.', 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=1000',
  jsonb_build_array(
    jsonb_build_object('type','paragraph','dropCap',true,'text','In our rush to optimize, commercial bread baking has replaced patience with chemical yeasts and rapid enzymes. What was once a slow, transformative alchemy of 36 hours has been compressed into 45 minutes of mechanical expansion. And our bodies are feeling the consequence.'),
    jsonb_build_object('type','paragraph','text','True fermentation is a dialogue between wild yeast, lactic acid bacteria, and time. During a slow, cool rise, these organisms pre-digest the flour starches and break down gluten proteins into easily absorbed amino acids. Minerals previously locked inside the wheat are unlocked, yielding bread that is exceptionally gentle on the digestive tract.'),
    jsonb_build_object('type','blockquote','text','To bake slowly is to engage in a quiet rebellion of quality against speed.'),
    jsonb_build_object('type','paragraph','text','At Aura Market, our hearth loaves are baked with wheat ground on stone mills just hours before mixing. This preserves the wheat germ—the heart of the grain containing healthy fats and vitamins. Every loaf rises with wild starter cultures that have been nurtured for half a century, carrying the scent of the forest floor and fresh air.')
  )
) ON CONFLICT DO NOTHING;

INSERT INTO journal_articles (title, date, excerpt, image, content) VALUES
('Living Off the Regenerative Soil', 'March 28, 2026', 'A conversation with biodynamic grower Clara Vance on soil microbiomes and cultivating nutrient density.', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000',
  jsonb_build_array(
    jsonb_build_object('type','paragraph','text','Most agricultural models look at soil as an empty glass that must be synthetically filled. In regenerative farming, the soil is treated as a complex living organism, boasting billions of fungi, bacteria, and insects working in beautiful mutual symbiosis.'),
    jsonb_build_object('type','paragraph','text','"When you feed soil synthetic nitrogen, you feed the crop directly but destroy the underground mycorrhizal network," Clara says, walking along rows of vibrant heirloom tomato vines. "That network is how plants draw deep trace minerals. Without it, produce grows large but remains nutritionally empty. Scent and flavor are the plant''s natural expression of mineral complexity."'),
    jsonb_build_object('type','poem','variant','light','lines',jsonb_build_array('The soil is dark and moist','Crawling with unseen wisdom.','The tomato takes what it needs','And returns sweetness to the tongue.','This is the simple economy','Of the regenerative earth.')),
    jsonb_build_object('type','paragraph','text','By focusing on organic compost cover-cropping and avoiding chemical tilling, Clara''s farm raises vegetables that hold up to 300% more iron, calcium, and antioxidants compared to conventional supermarket varieties. You can taste the difference instantly in our heirlooms: they are incredibly meaty, balanced, and fragrant.')
  )
) ON CONFLICT DO NOTHING;

INSERT INTO journal_articles (title, date, excerpt, image, content) VALUES
('The Silent Geometry of Green Tea', 'March 15, 2026', 'Nurturing daily focus: morning matcha preparation and the calming chemistry of L-theanine.', 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=1000',
  jsonb_build_array(
    jsonb_build_object('type','paragraph','text','The modern morning is often dominated by rapid adrenaline spikes—the quick buzz of dark espressos consumed while rushing past emails. But there is a different path: an ancient energy that elevates focus without raising tension.'),
    jsonb_build_object('type','paragraph','text','Shade-grown ceremonial green tea represents a miraculous botanical chemistry. By depriving the tea bushes of direct sunlight for weeks before harvesting, the plant hoards amino acids—particularly L-theanine. This compound crosses the blood-brain barrier, encouraging alpha brain waves associated with deep relaxation and calm, alert mindfulness.'),
    jsonb_build_object('type','poem','variant','dark','lines',jsonb_build_array('A ceramic bowl, warm to touch','A whisk of fine bamboo,','Bright green powder yields forest froth,','The mind settles like still water.'))
  )
) ON CONFLICT DO NOTHING;
