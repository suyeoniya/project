/**
 * Supabase client factory
 *
 * RULE: This is the ONLY file in the project that may instantiate a Supabase client.
 * All other modules must import from here instead of calling createClient directly.
 */

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/types/database";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "[supabase] Missing environment variables.\n" +
      "Copy .env.local.example → .env.local and fill in your Supabase credentials."
  );
}

/**
 * Browser-side Supabase client (safe to use in Client Components).
 * Reuses the same singleton per page navigation thanks to @supabase/ssr.
 */
export const supabase = createBrowserClient<Database>(
  supabaseUrl,
  supabaseAnonKey
);
