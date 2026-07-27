"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createCategory(formData: FormData) {
  const supabase = createClient();
  const name = String(formData.get("name"));
  const description = String(formData.get("description") || "");

  await supabase.from("categories").insert({
    name,
    slug: slugify(name),
    description,
  });

  revalidatePath("/admin/categories");
}

export async function updateCategory(categoryId: string, formData: FormData) {
  const supabase = createClient();
  const name = String(formData.get("name"));
  const description = String(formData.get("description") || "");

  await supabase
    .from("categories")
    .update({ name, description })
    .eq("id", categoryId);

  revalidatePath("/admin/categories");
}

export async function deleteCategory(categoryId: string) {
  const supabase = createClient();
  await supabase.from("categories").delete().eq("id", categoryId);
  revalidatePath("/admin/categories");
}
