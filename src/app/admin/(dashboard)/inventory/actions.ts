"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function updateInventory(productId: string, formData: FormData) {
  const supabase = createClient();

  const quantity = Number(formData.get("quantity"));
  const lowStockThreshold = Number(formData.get("low_stock_threshold"));

  await supabase.from("inventory").upsert({
    product_id: productId,
    quantity,
    low_stock_threshold: lowStockThreshold,
    updated_at: new Date().toISOString(),
  });

  revalidatePath("/admin/inventory");
  revalidatePath(`/admin/products/${productId}`);
  revalidatePath("/admin");
}
