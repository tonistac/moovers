"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { leadStatuses, type LeadStatus } from "@/lib/lead-status";

export type LoginState = { error: string } | undefined;

export async function login(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = formData.get("email")?.toString();
  const password = formData.get("password")?.toString();

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: "Invalid email or password." };
  }

  redirect("/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function updateLeadStatus(id: string, formData: FormData) {
  const status = formData.get("status")?.toString();
  if (!status || !leadStatuses.includes(status as LeadStatus)) return;

  const supabase = await createClient();
  await supabase.from("leads").update({ status }).eq("id", id);

  revalidatePath("/admin");
  revalidatePath(`/admin/leads/${id}`);
}
