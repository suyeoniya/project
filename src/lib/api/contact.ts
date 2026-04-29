/**
 * Contact domain API
 *
 * Handles all Supabase operations related to the `contacts` table.
 * Import `supabase` ONLY from "@/lib/supabase" — never instantiate a new client here.
 */

import { supabase } from "@/lib/supabase";
import type { ApiResult } from "@/types/api";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export interface Contact extends ContactPayload {
  id: string;
  created_at: string;
}

// ─── API Functions ────────────────────────────────────────────────────────────

/**
 * Submit a new contact form entry.
 */
export async function submitContact(
  payload: ContactPayload
): Promise<ApiResult<null>> {
  const { error } = await supabase
    .from("contacts")
    .insert(payload);

  if (error) {
    console.error("[contact/submitContact]", error.message);
    return { status: "error", message: error.message };
  }

  return { status: "success", data: null };
}

/**
 * Fetch all contact submissions (admin use only — enforce RLS on the table).
 */
export async function fetchContacts(): Promise<ApiResult<Contact[]>> {
  const { data, error } = await supabase
    .from("contacts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[contact/fetchContacts]", error.message);
    return { status: "error", message: error.message };
  }

  return { status: "success", data: (data ?? []) as Contact[] };
}
