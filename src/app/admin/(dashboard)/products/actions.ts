"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { ProductStatus } from "@/lib/supabase/types";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createProduct(formData: FormData) {
  const supabase = createClient();

  const name = String(formData.get("name"));
  const sku = String(formData.get("sku"));
  const categoryId = String(formData.get("category_id") || "") || null;
  const price = Number(formData.get("price"));
  const compareAtPrice = formData.get("compare_at_price")
    ? Number(formData.get("compare_at_price"))
    : null;
  const status = String(formData.get("status") || "draft") as ProductStatus;
  const description = String(formData.get("description") || "");
  const images = String(formData.get("images") || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const initialQuantity = Number(formData.get("initial_quantity") || 0);

  const { data: product, error } = await supabase
    .from("products")
    .insert({
      name,
      slug: slugify(name),
      sku,
      category_id: categoryId,
      price,
      compare_at_price: compareAtPrice,
      status,
      description,
      images,
    })
    .select()
    .single();

  if (error) {
    redirect(`/admin/products/new?error=${encodeURIComponent(error.message)}`);
  }

  await supabase.from("inventory").insert({
    product_id: product!.id,
    quantity: initialQuantity,
  });

  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProduct(productId: string, formData: FormData) {
  const supabase = createClient();

  const name = String(formData.get("name"));
  const sku = String(formData.get("sku"));
  const categoryId = String(formData.get("category_id") || "") || null;
  const price = Number(formData.get("price"));
  const compareAtPrice = formData.get("compare_at_price")
    ? Number(formData.get("compare_at_price"))
    : null;
  const status = String(formData.get("status") || "draft") as ProductStatus;
  const description = String(formData.get("description") || "");
  const images = String(formData.get("images") || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const { error } = await supabase
    .from("products")
    .update({
      name,
      sku,
      category_id: categoryId,
      price,
      compare_at_price: compareAtPrice,
      status,
      description,
      images,
      updated_at: new Date().toISOString(),
    })
    .eq("id", productId);

  if (error) {
    redirect(`/admin/products/${productId}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${productId}`);
  redirect("/admin/products");
}

export async function deleteProduct(productId: string) {
  const supabase = createClient();
  await supabase.from("products").delete().eq("id", productId);
  revalidatePath("/admin/products");
}
