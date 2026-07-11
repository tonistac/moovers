"use server";

import { createClient } from "@/lib/supabase/server";

export type LeadType = "quote" | "booking" | "contact";

export type LeadFormState =
  | { success: true }
  | { success: false; error: string }
  | undefined;

function str(formData: FormData, key: string): string | null {
  const value = formData.get(key);
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export async function submitLead(
  type: LeadType,
  _prevState: LeadFormState,
  formData: FormData
): Promise<LeadFormState> {
  const name = str(formData, "name");
  const email = str(formData, "email");
  const preferredDate = str(formData, "preferred_date");

  if (!name || !email) {
    return { success: false, error: "Name and email are required." };
  }

  if (type === "booking" && !preferredDate) {
    return { success: false, error: "Please select a move date." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("leads").insert({
    type,
    name,
    email,
    phone: str(formData, "phone"),
    origin_address: str(formData, "origin_address"),
    destination_address: str(formData, "destination_address"),
    property_size: str(formData, "property_size"),
    preferred_date: preferredDate,
    preferred_time_slot: str(formData, "preferred_time_slot"),
    message: str(formData, "message"),
  });

  if (error) {
    return {
      success: false,
      error: "Something went wrong submitting your request. Please try again.",
    };
  }

  return { success: true };
}
