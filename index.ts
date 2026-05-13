import { corsHeaders } from "https://esm.sh/@supabase/supabase-js@2.95.0/cors";

const PROFILE_URL = "https://soundcloud.com/artedepartment";
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

let cachedClientId: string | null = null;
let cachedAt = 0;
const CLIENT_ID_TTL = 1000 * 60 * 60 * 6; // 6h

async function getClientId(): Promise<string> {
  if (cachedClientId && Date.now() - cachedAt < CLIENT_ID_TTL) {
    return cachedClientId;
  }

  const html = await fetch(PROFILE_URL, {
    headers: { "User-Agent": UA, Accept: "text/html,*/*" },
    redirect: "follow",
  }).then((r) => r.text());

  const scripts = [
    ...html.matchAll(/src="(https:\/\/a-v2\.sndcdn\.com\/assets\/[^"]+\.js)"/g),
  ].map((m) => m[1]);

  for (const url of scripts) {
    try {
      const js = await fetch(url, { headers: { "User-Agent": UA } }).then((r) =>
        r.text(),
      );
      const m = js.match(/client_id\s*[:=]\s*"([a-zA-Z0-9]{32})"/);
      if (m) {
        cachedClientId = m[1];
        cachedAt = Date.now();
        return cachedClientId;
      }
    } catch (_) {
      // continue
    }
  }

  throw new Error("Could not extract SoundCloud client_id");
}

interface SCTrack {
  id: number;
  title: string;
  permalink_url: string;
  artwork_url: string | null;
  description: string | null;
  created_at: string;
  user?: { username?: string };
}

function upgradeArtwork(url: string | null): string {
  if (!url) return "";
  return url.replace(/-large\./, "-t500x500.");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const clientId = await getClientId();
    // Resolve user id from profile URL
    const userRes = await fetch(
      `https://api-v2.soundcloud.com/resolve?url=${encodeURIComponent(PROFILE_URL)}&client_id=${clientId}`,
      { headers: { "User-Agent": UA, Accept: "application/json" } },
    );

    if (!userRes.ok) {
      // Force a refresh of client_id on next call
      cachedClientId = null;
      const body = await userRes.text();
      console.error("Resolve failed", userRes.status, body.slice(0, 200));
      return new Response(
        JSON.stringify({
          status: "error",
          items: [],
          error: `Resolve ${userRes.status}`,
          upstream_status: userRes.status,
        }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const user = await userRes.json();
    const userId = user.id;

    const tracksRes = await fetch(
      `https://api-v2.soundcloud.com/users/${userId}/tracks?client_id=${clientId}&limit=20`,
      { headers: { "User-Agent": UA, Accept: "application/json" } },
    );

    if (!tracksRes.ok) {
      cachedClientId = null;
      const body = await tracksRes.text();
      console.error("Tracks failed", tracksRes.status, body.slice(0, 200));
      return new Response(
        JSON.stringify({
          status: "error",
          items: [],
          error: `Tracks ${tracksRes.status}`,
          upstream_status: tracksRes.status,
        }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const data = await tracksRes.json();
    const items = (data.collection as SCTrack[]).map((t) => ({
      title: t.title,
      link: t.permalink_url,
      pubDate: t.created_at,
      pubDateRaw: t.created_at,
      thumbnail: upgradeArtwork(t.artwork_url),
      description: t.description ?? "",
      author: t.user?.username ?? user.username ?? "Arte Department",
    }));

    return new Response(JSON.stringify({ status: "ok", items }), {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=300, s-maxage=300",
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.error("SoundCloud feed exception:", msg);
    cachedClientId = null;
    return new Response(
      JSON.stringify({ status: "error", items: [], error: msg }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
