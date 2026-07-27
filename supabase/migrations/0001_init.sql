-- NextCart CMS schema
-- Run this in the Supabase SQL editor, or via `supabase db push`.

create extension if not exists "pgcrypto";

-- ---------- PROFILES (extends auth.users) ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

-- Auto-create a profile row whenever a new auth user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- security-definer helper so RLS policies can check "is this user an admin"
-- without recursively hitting profiles' own RLS
create or replace function public.is_admin()
returns boolean
language sql
security definer set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ---------- CATEGORIES ----------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  created_at timestamptz not null default now()
);

-- ---------- PRODUCTS ----------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sku text not null unique,
  description text,
  category_id uuid references public.categories(id) on delete set null,
  price numeric(10,2) not null check (price >= 0),
  compare_at_price numeric(10,2) check (compare_at_price >= 0),
  images text[] not null default '{}',
  status text not null default 'draft' check (status in ('active', 'draft', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx on public.products(category_id);
create index if not exists products_status_idx on public.products(status);

-- ---------- INVENTORY ----------
create table if not exists public.inventory (
  product_id uuid primary key references public.products(id) on delete cascade,
  quantity integer not null default 0 check (quantity >= 0),
  low_stock_threshold integer not null default 5,
  updated_at timestamptz not null default now()
);

-- ---------- DISCOUNTS ----------
create table if not exists public.discounts (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  type text not null check (type in ('percentage', 'fixed')),
  value numeric(10,2) not null check (value >= 0),
  starts_at timestamptz,
  ends_at timestamptz,
  max_uses integer,
  used_count integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- ORDERS ----------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.profiles(id) on delete set null,
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'fulfilled', 'cancelled', 'refunded')),
  subtotal numeric(10,2) not null default 0,
  discount_total numeric(10,2) not null default 0,
  shipping_total numeric(10,2) not null default 0,
  total numeric(10,2) not null default 0,
  discount_code text references public.discounts(code),
  shipping_address jsonb,
  contact_email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_customer_idx on public.orders(customer_id);
create index if not exists orders_status_idx on public.orders(status);

-- ---------- ORDER ITEMS ----------
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  sku text not null,
  unit_price numeric(10,2) not null,
  quantity integer not null check (quantity > 0)
);

create index if not exists order_items_order_idx on public.order_items(order_id);

-- =====================================================================
-- ROW LEVEL SECURITY
-- =====================================================================

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.inventory enable row level security;
alter table public.discounts enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- PROFILES: users see/edit their own row; admins see/edit all
create policy "profiles_select_own_or_admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());
create policy "profiles_update_own_or_admin" on public.profiles
  for update using (id = auth.uid() or public.is_admin());
create policy "profiles_admin_insert" on public.profiles
  for insert with check (public.is_admin() or id = auth.uid());

-- CATEGORIES: public read, admin write
create policy "categories_public_read" on public.categories
  for select using (true);
create policy "categories_admin_write" on public.categories
  for insert with check (public.is_admin());
create policy "categories_admin_update" on public.categories
  for update using (public.is_admin());
create policy "categories_admin_delete" on public.categories
  for delete using (public.is_admin());

-- PRODUCTS: public read of active products, admin reads/writes everything
create policy "products_public_read_active" on public.products
  for select using (status = 'active' or public.is_admin());
create policy "products_admin_write" on public.products
  for insert with check (public.is_admin());
create policy "products_admin_update" on public.products
  for update using (public.is_admin());
create policy "products_admin_delete" on public.products
  for delete using (public.is_admin());

-- INVENTORY: admin only
create policy "inventory_admin_all" on public.inventory
  for select using (public.is_admin());
create policy "inventory_admin_write" on public.inventory
  for insert with check (public.is_admin());
create policy "inventory_admin_update" on public.inventory
  for update using (public.is_admin());
create policy "inventory_admin_delete" on public.inventory
  for delete using (public.is_admin());

-- DISCOUNTS: admin manages; anyone can read an active discount by code (for checkout validation)
create policy "discounts_public_read_active" on public.discounts
  for select using (active = true or public.is_admin());
create policy "discounts_admin_write" on public.discounts
  for insert with check (public.is_admin());
create policy "discounts_admin_update" on public.discounts
  for update using (public.is_admin());
create policy "discounts_admin_delete" on public.discounts
  for delete using (public.is_admin());

-- ORDERS: customers see their own orders; admins see/manage all
create policy "orders_select_own_or_admin" on public.orders
  for select using (customer_id = auth.uid() or public.is_admin());
create policy "orders_insert_own_or_admin" on public.orders
  for insert with check (customer_id = auth.uid() or public.is_admin());
create policy "orders_update_admin" on public.orders
  for update using (public.is_admin());
create policy "orders_delete_admin" on public.orders
  for delete using (public.is_admin());

-- ORDER ITEMS: follow the parent order's visibility
create policy "order_items_select_own_or_admin" on public.order_items
  for select using (
    public.is_admin() or exists (
      select 1 from public.orders o
      where o.id = order_items.order_id and o.customer_id = auth.uid()
    )
  );
create policy "order_items_insert_own_or_admin" on public.order_items
  for insert with check (
    public.is_admin() or exists (
      select 1 from public.orders o
      where o.id = order_items.order_id and o.customer_id = auth.uid()
    )
  );
create policy "order_items_admin_update" on public.order_items
  for update using (public.is_admin());
create policy "order_items_admin_delete" on public.order_items
  for delete using (public.is_admin());

-- ---------- seed categories to match the live storefront ----------
insert into public.categories (name, slug, description) values
  ('Audio', 'audio', 'Headphones, speakers & sound'),
  ('Carry', 'carry', 'Bags, packs & everyday carry'),
  ('Desk', 'desk', 'Tools for the workspace'),
  ('Wearables', 'wearables', 'Watches, rings & wearable tech'),
  ('Home', 'home', 'Objects for daily life'),
  ('Outdoor', 'outdoor', 'Built for movement')
on conflict (slug) do nothing;
