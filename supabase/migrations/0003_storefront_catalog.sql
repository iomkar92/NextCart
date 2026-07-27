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
   '[{"id":"r-12-1","author":"Priya S.","rating":5,"date":"2026-06-02","comment":"Exactly as described, arrived fast and the build quality is much better than I expected for the price."},{"id":"r-12-2","author":"Marcus L.","rating":4,"date":"2026-05-18","comment":"Solid everyday piece. Only wish it came in one more colorway."}]'::jsonb)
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
  ('NC-0009', 35), ('NC-0010', 15), ('NC-0011', 90), ('NC-0012', 12)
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
