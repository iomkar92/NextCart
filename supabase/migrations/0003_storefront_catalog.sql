-- NextCart storefront catalog
-- Extends the CMS schema with the presentation fields the storefront renders
-- (variants, reviews, ratings, tags, flags, short descriptions, category
-- tagline/image), then seeds the catalog + a few demo orders.
--
-- Safe to re-run: all inserts use ON CONFLICT / delete-then-insert.

-- ---------- 1. extend products ----------
alter table public.products
  add column if not exists short_description text,
  add column if not exists currency text not null default 'USD',
  add column if not exists rating numeric(2,1) not null default 0,
  add column if not exists review_count integer not null default 0,
  add column if not exists is_featured boolean not null default false,
  add column if not exists is_new boolean not null default false,
  add column if not exists tags text[] not null default '{}',
  add column if not exists variants jsonb not null default '[]'::jsonb,
  add column if not exists reviews jsonb not null default '[]'::jsonb;

-- ---------- 2. extend categories ----------
alter table public.categories
  add column if not exists tagline text,
  add column if not exists image_url text;

-- ---------- 3. let the storefront (anon) read stock levels ----------
-- Inventory was admin-only; the storefront shows "in stock / N left", so allow
-- public read. (Quantity/threshold aren't sensitive for a storefront.)
drop policy if exists "inventory_public_read" on public.inventory;
create policy "inventory_public_read" on public.inventory
  for select using (true);

-- ---------- 4. category tagline + image ----------
update public.categories set tagline = 'Headphones, speakers & sound',
  image_url = 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1200&q=80' where slug = 'audio';
update public.categories set tagline = 'Bags, packs & everyday carry',
  image_url = 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200&q=80' where slug = 'carry';
update public.categories set tagline = 'Tools for the workspace',
  image_url = 'https://images.unsplash.com/photo-1519219788971-717aecc7f4a2?w=1200&q=80' where slug = 'desk';
update public.categories set tagline = 'Watches, rings & wearable tech',
  image_url = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&q=80' where slug = 'wearables';
update public.categories set tagline = 'Objects for daily life',
  image_url = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80' where slug = 'home';
update public.categories set tagline = 'Built for movement',
  image_url = 'https://images.unsplash.com/photo-1502904550040-7534597429ae?w=1200&q=80' where slug = 'outdoor';

-- ---------- 5. products ----------
insert into public.products
  (slug, name, sku, description, short_description, category_id, price, compare_at_price,
   currency, images, status, rating, review_count, is_featured, is_new, tags, variants, reviews)
values
  ('aro-wireless-headphones', 'Aro Wireless Headphones', 'NC-0001',
   'Aro pairs a 40mm driver with adaptive ANC that recalibrates every few seconds to your environment. 32-hour battery, memory-foam ear cups, and a fold-flat hinge for travel.',
   'Over-ear headphones with adaptive noise cancelling.',
   (select id from public.categories where slug = 'audio'),
   179, 219, 'USD',
   array['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80','https://images.unsplash.com/photo-1484704849700-f032a568e944?w=1200&q=80'],
   'active', 4.6, 128, true, false, array['bestseller'],
   '[{"id":"v1","label":"Charcoal","inStock":true},{"id":"v2","label":"Sandstone","inStock":true},{"id":"v3","label":"Moss","inStock":false}]'::jsonb,
   '[{"id":"r-1-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-1-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('field-tote-bag', 'Field Tote Bag', 'NC-0002',
   'Cut from 18oz waxed canvas with a full-grain leather base panel, the Field Tote carries a 15-inch laptop, a change of clothes, and still has room for groceries on the way home.',
   'Waxed-canvas tote with a leather base and long straps.',
   (select id from public.categories where slug = 'carry'),
   89, null, 'USD',
   array['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&q=80','https://images.unsplash.com/photo-1591561954557-26941169b49e?w=1200&q=80'],
   'active', 4.8, 74, true, true, array['new'],
   '[{"id":"v1","label":"Olive","inStock":true},{"id":"v2","label":"Black","inStock":true}]'::jsonb,
   '[{"id":"r-2-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-2-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('desk-lamp-arc', 'Arc Desk Lamp', 'NC-0003',
   'A counterweighted steel arm holds its position at any angle. Touch-dim from 2700K to 4000K, with a USB-C port built into the base for charging a phone while you work.',
   'Dimmable LED task lamp with a counterweighted arm.',
   (select id from public.categories where slug = 'desk'),
   129, null, 'USD',
   array['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1200&q=80','https://images.unsplash.com/photo-1524634126442-357e0eac3c14?w=1200&q=80'],
   'active', 4.4, 51, false, false, array[]::text[],
   '[{"id":"v1","label":"Matte Black","inStock":true},{"id":"v2","label":"Warm White","inStock":true}]'::jsonb,
   '[{"id":"r-3-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-3-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('loop-hybrid-watch', 'Loop Hybrid Watch', 'NC-0004',
   'Loop looks like a plain analog watch and behaves like one — until you check the app. Two-week battery life, swim-proof to 50m, and a sapphire crystal face.',
   'Analog face, two-week battery, hidden activity tracking.',
   (select id from public.categories where slug = 'wearables'),
   249, 289, 'USD',
   array['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&q=80','https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=1200&q=80'],
   'active', 4.5, 96, true, false, array['bestseller'],
   '[{"id":"v1","label":"Steel / Brown Strap","inStock":true},{"id":"v2","label":"Black / Black Strap","inStock":true}]'::jsonb,
   '[{"id":"r-4-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-4-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('kettle-pour-over', 'Pour-Over Kettle', 'NC-0005',
   'A precision gooseneck spout for slow, even pours, with a thermometer built directly into the lid so you can hit your target temperature without guessing.',
   'Gooseneck kettle with an integrated thermometer.',
   (select id from public.categories where slug = 'home'),
   69, null, 'USD',
   array['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80','https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&q=80'],
   'active', 4.7, 63, false, true, array['new'],
   '[{"id":"v1","label":"Brushed Steel","inStock":true}]'::jsonb,
   '[{"id":"r-5-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-5-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('trail-daypack-22l', 'Trail Daypack 22L', 'NC-0006',
   'Built for full-day routes: a ventilated foam back panel, hip-belt pockets you can reach without stopping, and a packed-in rain cover for when the forecast turns.',
   '22L pack with a ventilated back panel and rain cover.',
   (select id from public.categories where slug = 'outdoor'),
   139, null, 'USD',
   array['https://images.unsplash.com/photo-1571875257727-256c39da42af?w=1200&q=80','https://images.unsplash.com/photo-1622260614153-03223fb1c99a?w=1200&q=80'],
   'active', 4.3, 39, false, false, array[]::text[],
   '[{"id":"v1","label":"Slate","inStock":true},{"id":"v2","label":"Rust","inStock":true}]'::jsonb,
   '[{"id":"r-6-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-6-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('mini-bluetooth-speaker', 'Pebble Mini Speaker', 'NC-0007',
   'Fully waterproof and dust-proof, the Pebble clips onto a bag strap and still puts out surprisingly full sound for something this small.',
   'Palm-sized speaker, IP67 rated, 12-hour battery.',
   (select id from public.categories where slug = 'audio'),
   59, null, 'USD',
   array['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=1200&q=80','https://images.unsplash.com/photo-1596460107916-430662021049?w=1200&q=80'],
   'active', 4.2, 210, false, false, array['bestseller'],
   '[{"id":"v1","label":"Coral","inStock":true},{"id":"v2","label":"Graphite","inStock":true},{"id":"v3","label":"Sky","inStock":true}]'::jsonb,
   '[{"id":"r-7-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-7-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('leather-card-wallet', 'Slim Card Wallet', 'NC-0008',
   'A single fold of vegetable-tanned leather that gets better with age. Holds up to eight cards and folded cash without adding bulk to a front pocket.',
   'Full-grain leather wallet, holds up to 8 cards.',
   (select id from public.categories where slug = 'carry'),
   49, null, 'USD',
   array['https://images.unsplash.com/photo-1627123424574-724758594e93?w=1200&q=80','https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&q=80'],
   'active', 4.6, 88, false, false, array[]::text[],
   '[{"id":"v1","label":"Cognac","inStock":true},{"id":"v2","label":"Black","inStock":true}]'::jsonb,
   '[{"id":"r-8-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-8-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('mechanical-keyboard-tkl', 'Keystone TKL Keyboard', 'NC-0009',
   'A gasket-mounted case tuned for a softer, quieter keystroke. Hot-swap switch sockets mean you can change the feel without picking up a soldering iron.',
   'Hot-swappable tenkeyless keyboard with a gasket mount.',
   (select id from public.categories where slug = 'desk'),
   159, 179, 'USD',
   array['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&q=80','https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=1200&q=80'],
   'active', 4.7, 145, true, false, array['bestseller'],
   '[{"id":"v1","label":"Linear Switches","inStock":true},{"id":"v2","label":"Tactile Switches","inStock":true}]'::jsonb,
   '[{"id":"r-9-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-9-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('ceramic-pour-set', 'Ceramic Pour Set', 'NC-0010',
   'Each piece is hand-glazed, so no two sets are identical. Includes a 1L carafe and two 300ml mugs, all stoneware and dishwasher-safe.',
   'Two mugs and a carafe, hand-glazed in small batches.',
   (select id from public.categories where slug = 'home'),
   45, null, 'USD',
   array['https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=1200&q=80','https://images.unsplash.com/photo-1517705008128-361805f42e86?w=1200&q=80'],
   'active', 4.5, 29, false, true, array['new'],
   '[{"id":"v1","label":"Sand","inStock":true},{"id":"v2","label":"Slate","inStock":true}]'::jsonb,
   '[{"id":"r-10-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-10-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('insulated-bottle-750', 'Insulated Bottle 750ml', 'NC-0011',
   'Double-wall vacuum insulation keeps cold drinks cold for 24 hours and hot drinks hot for 12. A wide mouth fits standard ice cubes.',
   'Double-wall steel bottle, cold for 24 hours.',
   (select id from public.categories where slug = 'outdoor'),
   39, null, 'USD',
   array['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1200&q=80','https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1200&q=80'],
   'active', 4.4, 172, false, false, array[]::text[],
   '[{"id":"v1","label":"Forest","inStock":true},{"id":"v2","label":"Clay","inStock":true},{"id":"v3","label":"Steel","inStock":true}]'::jsonb,
   '[{"id":"r-11-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-11-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('smart-ring-pulse', 'Pulse Smart Ring', 'NC-0012',
   'No screen, no vibrations — just a titanium ring that tracks sleep stages, resting heart rate, and recovery, synced to an app you check when you want to.',
   'Sleep and recovery tracking in a titanium ring.',
   (select id from public.categories where slug = 'wearables'),
   299, null, 'USD',
   array['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&q=80','https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&q=80'],
   'active', 4.1, 54, false, false, array[]::text[],
   '[{"id":"v1","label":"Size 8","inStock":true},{"id":"v2","label":"Size 9","inStock":true},{"id":"v3","label":"Size 10","inStock":false}]'::jsonb,
   '[{"id":"r-12-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-12-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  -- ----- additional products so each category has four -----
  ('studio-monitor-speakers', 'Studio Monitor Speakers', 'NC-0013',
   'A pair of two-way active monitors with a woven glass-fibre woofer and a silk-dome tweeter, tuned flat for honest mixing and just as happy on a bookshelf.',
   'Two-way active monitors tuned flat and honest.',
   (select id from public.categories where slug = 'audio'),
   329, null, 'USD',
   array['https://images.unsplash.com/photo-1545454675-3531b543be5d?w=1200&q=80','https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=1200&q=80'],
   'active', 4.7, 64, true, false, array['bestseller'],
   '[{"id":"v1","label":"Single","inStock":true},{"id":"v2","label":"Pair","inStock":true}]'::jsonb,
   '[{"id":"r-13-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-13-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('clip-earbuds', 'Clip Open Earbuds', 'NC-0014',
   'Open-ear buds that clip over the ear instead of plugging in, so you hear your music and the world at the same time. Sweat-proof, with an 8-hour charge.',
   'Open-ear clip buds that let the world in.',
   (select id from public.categories where slug = 'audio'),
   99, 119, 'USD',
   array['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=1200&q=80','https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=1200&q=80'],
   'active', 4.3, 156, false, true, array['new'],
   '[{"id":"v1","label":"Black","inStock":true},{"id":"v2","label":"Ivory","inStock":true}]'::jsonb,
   '[{"id":"r-14-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-14-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('weekender-duffel', 'Weekender Duffel', 'NC-0015',
   'A 40L duffel in water-resistant coated canvas with a separate base compartment for shoes and a strap that slips over a roller bag handle for travel days.',
   '40L travel duffel with a shoe compartment.',
   (select id from public.categories where slug = 'carry'),
   159, null, 'USD',
   array['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200&q=80','https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&q=80'],
   'active', 4.6, 47, false, false, array[]::text[],
   '[{"id":"v1","label":"Sand","inStock":true},{"id":"v2","label":"Navy","inStock":true}]'::jsonb,
   '[{"id":"r-15-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-15-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('sling-pack-4l', 'Sling Pack 4L', 'NC-0016',
   'A compact 4L sling for the essentials — phone, wallet, keys, a compact camera — with a magnetic buckle you can open one-handed and a hidden security pocket.',
   'Compact 4L everyday sling with a magnetic buckle.',
   (select id from public.categories where slug = 'carry'),
   69, null, 'USD',
   array['https://images.unsplash.com/photo-1547949003-9792a18a2601?w=1200&q=80','https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=1200&q=80'],
   'active', 4.4, 82, false, true, array['new'],
   '[{"id":"v1","label":"Black","inStock":true},{"id":"v2","label":"Olive","inStock":true}]'::jsonb,
   '[{"id":"r-16-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-16-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('desk-shelf-riser', 'Desk Shelf Riser', 'NC-0017',
   'A solid oak monitor riser that lifts your screen to eye level and tucks a keyboard, notebook and cables underneath to clear the desk.',
   'Solid oak monitor riser with storage underneath.',
   (select id from public.categories where slug = 'desk'),
   89, null, 'USD',
   array['https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=80','https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&q=80'],
   'active', 4.5, 38, false, false, array[]::text[],
   '[{"id":"v1","label":"Oak","inStock":true},{"id":"v2","label":"Walnut","inStock":true}]'::jsonb,
   '[{"id":"r-17-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-17-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('cable-management-kit', 'Cable Management Kit', 'NC-0018',
   'Everything to tidy a desk in one box: a magnetic cable tray, adhesive clips, reusable ties and a weighted cable anchor so charging cables never fall behind the desk again.',
   'A complete kit to tame desk cables.',
   (select id from public.categories where slug = 'desk'),
   29, null, 'USD',
   array['https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80','https://images.unsplash.com/photo-1593618998160-e34014e67546?w=1200&q=80'],
   'active', 4.2, 61, false, false, array[]::text[],
   '[{"id":"v1","label":"Black","inStock":true},{"id":"v2","label":"White","inStock":true}]'::jsonb,
   '[{"id":"r-18-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-18-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('fitness-band-move', 'Fitness Band Move', 'NC-0019',
   'A slim fitness band with a two-week battery, continuous heart-rate, sleep tracking and a bright AMOLED strip you can read in sunlight.',
   'Slim activity band with a two-week battery.',
   (select id from public.categories where slug = 'wearables'),
   129, 149, 'USD',
   array['https://images.unsplash.com/photo-1585515320310-259814833e62?w=1200&q=80','https://images.unsplash.com/photo-1544233726-9f1d2b27be8b?w=1200&q=80'],
   'active', 4.1, 203, true, false, array['bestseller'],
   '[{"id":"v1","label":"Black","inStock":true},{"id":"v2","label":"Coral","inStock":true},{"id":"v3","label":"Mist","inStock":false}]'::jsonb,
   '[{"id":"r-19-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-19-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('classic-chrono-watch', 'Classic Chrono Watch', 'NC-0020',
   'A 40mm stainless chronograph on a sapphire crystal, with a quartz movement, 100m water resistance and an interchangeable quick-release strap.',
   '40mm stainless chronograph, sapphire crystal.',
   (select id from public.categories where slug = 'wearables'),
   199, null, 'USD',
   array['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=1200&q=80','https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80'],
   'active', 4.6, 51, false, false, array[]::text[],
   '[{"id":"v1","label":"Silver / Black","inStock":true},{"id":"v2","label":"Gold / Brown","inStock":true}]'::jsonb,
   '[{"id":"r-20-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-20-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('cast-iron-skillet', 'Cast Iron Skillet', 'NC-0021',
   'A pre-seasoned 10-inch cast iron skillet that goes from stovetop to oven to table, and gets more non-stick with every use. A lifetime pan.',
   'Pre-seasoned 10-inch cast iron, stove to oven.',
   (select id from public.categories where slug = 'home'),
   59, null, 'USD',
   array['https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&q=80','https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=1200&q=80'],
   'active', 4.8, 132, true, false, array['bestseller'],
   '[{"id":"v1","label":"10-inch","inStock":true},{"id":"v2","label":"12-inch","inStock":true}]'::jsonb,
   '[{"id":"r-21-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-21-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('linen-throw-blanket', 'Linen Throw Blanket', 'NC-0022',
   'A stonewashed pure-linen throw that softens with every wash. Breathable enough for summer, warm enough layered in winter.',
   'Stonewashed pure-linen throw, softer every wash.',
   (select id from public.categories where slug = 'home'),
   89, null, 'USD',
   array['https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80','https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=1200&q=80'],
   'active', 4.5, 40, false, true, array['new'],
   '[{"id":"v1","label":"Oatmeal","inStock":true},{"id":"v2","label":"Slate","inStock":true},{"id":"v3","label":"Terracotta","inStock":true}]'::jsonb,
   '[{"id":"r-22-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-22-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('camp-stove-compact', 'Camp Stove Compact', 'NC-0023',
   'A folding backpacking stove that packs to the size of a lighter and boils a litre in under four minutes. Piezo ignition, no matches needed.',
   'Folding backpacking stove, boils fast.',
   (select id from public.categories where slug = 'outdoor'),
   75, null, 'USD',
   array['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&q=80','https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80'],
   'active', 4.4, 58, false, false, array[]::text[],
   '[{"id":"v1","label":"Stove only","inStock":true},{"id":"v2","label":"Stove + pot","inStock":true}]'::jsonb,
   '[{"id":"r-23-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-23-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb),

  ('trekking-poles-pair', 'Trekking Poles Pair', 'NC-0024',
   'A pair of aluminium trekking poles that collapse to 15 inches, with cork grips that wick sweat and quick-lock levers you can adjust with gloves on.',
   'Collapsible aluminium poles with cork grips.',
   (select id from public.categories where slug = 'outdoor'),
   89, 109, 'USD',
   array['https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80','https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&q=80'],
   'active', 4.3, 66, false, false, array[]::text[],
   '[{"id":"v1","label":"Pair","inStock":true}]'::jsonb,
   '[{"id":"r-24-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-24-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb)
on conflict (slug) do update set
  name = excluded.name,
  sku = excluded.sku,
  description = excluded.description,
  short_description = excluded.short_description,
  category_id = excluded.category_id,
  price = excluded.price,
  compare_at_price = excluded.compare_at_price,
  currency = excluded.currency,
  images = excluded.images,
  status = excluded.status,
  rating = excluded.rating,
  review_count = excluded.review_count,
  is_featured = excluded.is_featured,
  is_new = excluded.is_new,
  tags = excluded.tags,
  variants = excluded.variants,
  reviews = excluded.reviews,
  updated_at = now();

-- ---------- 6. inventory (stock) ----------
insert into public.inventory (product_id, quantity, low_stock_threshold)
select p.id, v.quantity, 5
from (values
  ('NC-0001', 42), ('NC-0002', 18), ('NC-0003', 30), ('NC-0004', 25),
  ('NC-0005', 40), ('NC-0006', 22), ('NC-0007', 80), ('NC-0008', 60),
  ('NC-0009', 35), ('NC-0010', 15), ('NC-0011', 90), ('NC-0012', 12),
  ('NC-0013', 20), ('NC-0014', 70), ('NC-0015', 24), ('NC-0016', 55),
  ('NC-0017', 33), ('NC-0018', 120), ('NC-0019', 44), ('NC-0020', 27),
  ('NC-0021', 48), ('NC-0022', 36), ('NC-0023', 41), ('NC-0024', 29)
) as v(sku, quantity)
join public.products p on p.sku = v.sku
on conflict (product_id) do update set
  quantity = excluded.quantity,
  updated_at = now();

-- ---------- 7. demo orders for getmeomi@gmail.com ----------
do $$
declare
  uid uuid;
  o1 uuid := '00000000-0000-0000-0000-0000000a0001';
  o2 uuid := '00000000-0000-0000-0000-0000000a0002';
  o3 uuid := '00000000-0000-0000-0000-0000000a0003';
begin
  select id into uid from auth.users where email = 'getmeomi@gmail.com';
  if uid is null then
    raise notice 'User getmeomi@gmail.com not found; skipping demo order seed.';
    return;
  end if;

  -- clean any previous seed for idempotency
  delete from public.order_items where order_id in (o1, o2, o3);
  delete from public.orders where id in (o1, o2, o3);

  insert into public.orders
    (id, customer_id, status, subtotal, discount_total, shipping_total, total,
     contact_email, shipping_address, created_at, updated_at)
  values
    (o1, uid, 'fulfilled', 228, 0, 0, 228, 'getmeomi@gmail.com',
     '{"fullName":"Jordan Lee","line1":"123 Market Street","city":"San Francisco","state":"CA","postalCode":"94103","country":"United States"}'::jsonb,
     now() - interval '15 days', now() - interval '15 days'),
    (o2, uid, 'paid', 139, 0, 0, 139, 'getmeomi@gmail.com',
     '{"fullName":"Jordan Lee","line1":"123 Market Street","city":"San Francisco","state":"CA","postalCode":"94103","country":"United States"}'::jsonb,
     now() - interval '28 days', now() - interval '28 days'),
    (o3, uid, 'pending', 89, 0, 8, 97, 'getmeomi@gmail.com',
     '{"fullName":"Jordan Lee","line1":"123 Market Street","city":"San Francisco","state":"CA","postalCode":"94103","country":"United States"}'::jsonb,
     now() - interval '2 days', now() - interval '2 days');

  insert into public.order_items (order_id, product_id, product_name, sku, unit_price, quantity)
  select o1, p.id, p.name, p.sku, p.price, 1 from public.products p where p.sku in ('NC-0001', 'NC-0008');
  insert into public.order_items (order_id, product_id, product_name, sku, unit_price, quantity)
  select o2, p.id, p.name, p.sku, p.price, 1 from public.products p where p.sku = 'NC-0006';
  insert into public.order_items (order_id, product_id, product_name, sku, unit_price, quantity)
  select o3, p.id, p.name, p.sku, p.price, 1 from public.products p where p.sku = 'NC-0002';
end $$;
