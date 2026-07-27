export type ProductStatus = "active" | "draft" | "archived";
export type OrderStatus = "pending" | "paid" | "fulfilled" | "cancelled" | "refunded";
export type DiscountType = "percentage" | "fixed";
export type Role = "customer" | "admin";

// NOTE: these row shapes are declared as `type` aliases (not `interface`) on
// purpose. @supabase/supabase-js constrains each table's Row/Insert/Update to
// `Record<string, unknown>`, and a TypeScript `interface` is NOT assignable to
// that (it has no implicit index signature, since it can be augmented later),
// which would collapse the whole schema to `never`. A `type` alias of an
// object literal does get the implicit index signature, so the query builder
// stays fully typed.
export type Profile = {
  id: string;
  full_name: string | null;
  role: Role;
  created_at: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
  // Storefront presentation fields (added in migration 0003).
  tagline: string | null;
  image_url: string | null;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  sku: string;
  description: string | null;
  category_id: string | null;
  price: number;
  compare_at_price: number | null;
  images: string[];
  status: ProductStatus;
  created_at: string;
  updated_at: string;
  // Storefront presentation fields (added in migration 0003).
  short_description: string | null;
  currency: string;
  rating: number;
  review_count: number;
  is_featured: boolean;
  is_new: boolean;
  tags: string[];
  variants: unknown; // jsonb: { id, label, inStock }[]
  reviews: unknown; // jsonb: { id, author, rating, date, comment }[]
  categories?: Category | null;
  inventory?: Inventory | null;
};

export type Inventory = {
  product_id: string;
  quantity: number;
  low_stock_threshold: number;
  updated_at: string;
};

export type Discount = {
  id: string;
  code: string;
  type: DiscountType;
  value: number;
  starts_at: string | null;
  ends_at: string | null;
  max_uses: number | null;
  used_count: number;
  active: boolean;
  created_at: string;
};

export type Order = {
  id: string;
  customer_id: string | null;
  status: OrderStatus;
  subtotal: number;
  discount_total: number;
  shipping_total: number;
  total: number;
  discount_code: string | null;
  shipping_address: Record<string, unknown> | null;
  contact_email: string | null;
  created_at: string;
  updated_at: string;
  profiles?: Profile | null;
  order_items?: OrderItem[];
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  sku: string;
  unit_price: number;
  quantity: number;
};

// Minimal Database type so the Supabase client stays type-safe without
// generating a full CLI schema dump. Expand with `supabase gen types` later.
// Each table carries a `Relationships` key and the schema carries the empty
// Views/Functions/Enums/CompositeTypes maps that @supabase/supabase-js's
// GenericSchema constraint requires — without them the query builder falls
// back to `never` and inserts/selects fail to type-check.
export type Database = {
  public: {
    Tables: {
      profiles: { Row: Profile; Insert: Partial<Profile>; Update: Partial<Profile>; Relationships: [] };
      categories: { Row: Category; Insert: Partial<Category>; Update: Partial<Category>; Relationships: [] };
      products: {
        Row: Product;
        Insert: Partial<Product>;
        Update: Partial<Product>;
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
      inventory: {
        Row: Inventory;
        Insert: Partial<Inventory>;
        Update: Partial<Inventory>;
        Relationships: [
          {
            foreignKeyName: "inventory_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: true;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      discounts: { Row: Discount; Insert: Partial<Discount>; Update: Partial<Discount>; Relationships: [] };
      orders: {
        Row: Order;
        Insert: Partial<Order>;
        Update: Partial<Order>;
        Relationships: [
          {
            foreignKeyName: "orders_customer_id_fkey";
            columns: ["customer_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "orders_discount_code_fkey";
            columns: ["discount_code"];
            isOneToOne: false;
            referencedRelation: "discounts";
            referencedColumns: ["code"];
          },
        ];
      };
      order_items: {
        Row: OrderItem;
        Insert: Partial<OrderItem>;
        Update: Partial<OrderItem>;
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "order_items_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
