"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { DiscountType } from "@/lib/supabase/types";

export async function createDiscount(formData: FormData) {
  const supabase = createClient();

  const code = String(formData.get("code")).toUpperCase().trim();
  const type = String(formData.get("type")) as DiscountType;
  const value = Number(formData.get("value"));
  const maxUses = formData.get("max_uses") ? Number(formData.get("max_uses")) : null;
  const startsAt = formData.get("starts_at") ? String(formData.get("starts_at")) : null;
  const endsAt = formData.get("ends_at") ? String(formData.get("ends_at")) : null;

  await supabase.from("discounts").insert({
    code,
    type,
    value,
    max_uses: maxUses,
    starts_at: startsAt,
    ends_at: endsAt,
  });

  revalidatePath("/admin/discounts");
}

export async function toggleDiscount(discountId: string, active: boolean) {
  const supabase = createClient();
  await supabase.from("discounts").update({ active }).eq("id", discountId);
  revalidatePath("/admin/discounts");
}

export async function deleteDiscount(discountId: string) {
  const supabase = createClient();
  await supabase.from("discounts").delete().eq("id", discountId);
  revalidatePath("/admin/discounts");
}
