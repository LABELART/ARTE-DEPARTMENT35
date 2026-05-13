import { supabase } from "@/integrations/supabase/client";

const PROJECT_ID = import.meta.env.VITE_SUPABASE_PROJECT_ID;
const FUNCTIONS_BASE = `https://${PROJECT_ID}.supabase.co/functions/v1`;

/**
 * Invoke a public feed edge function via direct fetch (public, no auth).
 * Returns parsed JSON or throws.
 */
export async function fetchFeed<T = unknown>(functionName: string): Promise<T> {
  const res = await fetch(`${FUNCTIONS_BASE}/${functionName}`, {
    headers: {
      apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
    },
  });
  if (!res.ok) throw new Error(`Feed ${functionName} failed: ${res.status}`);
  return res.json();
}

export { supabase };
