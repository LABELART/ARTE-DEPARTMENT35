import { corsHeaders } from "https://esm.sh/@supabase/supabase-js@2.95.0/cors";

const BEATPORT_URL =
  "https://www.beatport.com/label/arte-department/122854/releases";

interface BPItem {
  id: string;
  url: string;
  title: string;
  image: string;
  date_published: string;
  author?: { name: string };
}

function decodeEntities(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function extractFromNextData(html: string): BPItem[] {
  // Beatport usa Next.js — todos os dados ficam em __NEXT_DATA__
  const m = html.match(
    /<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/,
  );
  if (!m) return [];

  try {
    const json = JSON.parse(m[1]);
    // navega procurando arrays de releases (estrutura pode variar)
    const releases =
      json?.props?.pageProps?.dehydratedState?.queries
        ?.flatMap((q: any) => q?.state?.data?.results ?? q?.state?.data?.data ?? [])
        ?.filter((r: any) => r?.release_id || r?.id) ?? [];

    return releases.slice(0, 20).map((r: any) => {
      const id = String(r.release_id ?? r.id);
      const slug = r.slug ?? r.release_name?.toLowerCase().replace(/\s+/g, "-");
      const name = r.name ?? r.release_name ?? "Release";
      const artists = (r.artists ?? [])
        .map((a: any) => a.name ?? a.artist_name)
        .filter(Boolean)
        .join(", ");
      const image =
        r.image?.uri ??
        r.release_image_uri ??
        r.image?.dynamic_uri?.replace("{w}x{h}", "500x500") ??
        "";
      return {
        id,
        url: `https://www.beatport.com/release/${slug}/${id}`,
        title: artists ? `${artists} - ${name}` : name,
        image,
        date_published: r.publish_date ?? r.new_release_date ?? new Date().toISOString(),
        author: artists ? { name: artists } : undefined,
      };
    });
  } catch {
    return [];
  }
}

function extractWithRegex(html: string): BPItem[] {
  const items: BPItem[] = [];
  const seen = new Set<string>();
  // procura imagens de capas hospedadas no CDN do Beatport
  const imgRegex =
    /<img[^>]+(?:src|data-src)="(https:\/\/geo-media\.beatport\.com\/image[^"]+)"[^>]*alt="([^"]*)"/g;

  let match;
  let count = 0;
  while ((match = imgRegex.exec(html)) !== null && count < 12) {
    const src = match[1];
    const alt = decodeEntities(match[2] || "New Release");
    if (seen.has(src)) continue;
    seen.add(src);
    items.push({
      id: `beatport-${count}`,
      url: BEATPORT_URL,
      title: alt,
      image: src,
      date_published: new Date().toISOString(),
    });
    count++;
  }
  return items;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const res = await fetch(BEATPORT_URL, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });

    if (!res.ok) {
      console.warn(`Beatport upstream error: ${res.status}`);
      return new Response(
        JSON.stringify({
          items: [],
          upstream_status: res.status,
          error: `Upstream error: ${res.status}`,
        }),
        {
          status: 200,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
            "Cache-Control": "public, max-age=60, s-maxage=60",
          },
        },
      );
    }

    const html = await res.text();
    let items = extractFromNextData(html);
    if (items.length === 0) items = extractWithRegex(html);

    return new Response(JSON.stringify({ items }), {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=600, s-maxage=600",
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.error("Beatport feed exception:", msg);
    return new Response(
      JSON.stringify({ items: [], error: msg }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }
});
