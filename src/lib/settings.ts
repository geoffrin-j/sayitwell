import { site } from "../content/site";

/**
 * Public site settings kept in Supabase (table site_settings, supabase/schema.sql), so the owner can change them in
 * the Supabase dashboard without a redeploy. Read with one small request (no Supabase library): anyone may read them,
 * so they must never hold secrets. Returns "" when Supabase isn't set up, the key is missing or the request fails.
 */
export async function siteSetting(key: string): Promise<string> {
  if (!site.supabaseUrl || !site.supabaseKey) return "";
  try {
    const res = await fetch(`${site.supabaseUrl}/rest/v1/site_settings?select=value&key=eq.${encodeURIComponent(key)}`, {
      headers: { apikey: site.supabaseKey },
    });
    if (!res.ok) return "";
    const rows: { value?: string }[] = await res.json();
    return (rows[0]?.value ?? "").trim();
  } catch {
    return "";
  }
}
