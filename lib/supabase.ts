/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

/**
 * Server-only admin client. Returns null if env vars are absent so callers can
 * degrade gracefully (the NDA agreement still records via email / logs).
 */
export const supabaseAdmin: SupabaseClient | null =
  url && serviceKey
    ? createClient(url, serviceKey, { auth: { persistSession: false } })
    : null;

export const isSupabaseConfigured = Boolean(url && serviceKey);
