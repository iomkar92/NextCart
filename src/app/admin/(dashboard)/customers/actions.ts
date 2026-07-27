"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function setRole(profileId: string, role: "admin" | "customer") {
  const supabase = createClient();
  await supabase.from("profiles").update({ role }).eq("id", profileId);
  revalidatePath("/admin/customers");
}
