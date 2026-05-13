import { corsHeaders } from "https://esm.sh/@supabase/supabase-js@2.95.0/cors";

// RSS oficial do YouTube (não expira, não depende de terceiros)
const YOUTUBE_RSS =
  "https://www.youtube.com/feeds/videos.xml?channel_id=UCd678e4yKwL433Q4FDZdYbA";

interface YTItem {
  id: string;
  url: string;
  title: string;
  image: string;
  date_published: string;
  author?: string;
}

// Parser leve de XML/Atom — evita dependências externas
function parseAtom(xml: string): YTItem[] {
  const items: YTItem[] = [];
  const entries = xml.split(/<entry>/).slice(1);

  for (const raw of entries) {
    const entry = raw.split(/<\/entry>/)[0];
    const get = (tag: string) => {
      const m = entry.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`));
      return m ? m[1].trim() : "";
    };
    const attr = (tag: string, attrName: string) => {
      const m = entry.match(new RegExp(`<${tag}[^>]*${attrName}="([^"]+)"`));
      return m ? m[1] : "";
    };

    const videoId = get("yt:videoId");
    const title = get("title").replace(/<!\[CDATA\[|\]\]>/g, "");
    const published = get("published");
    const author = get("name");
    const link = attr("link", "href") || `https://www.youtube.com/watch?v=${videoId}`;
    const image =
      attr("media:thumbnail", "url") ||
      `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

    if (videoId) {
      items.push({
        id: videoId,
        url: link,
        title,
        image,
        date_published: published,
        author,
      });
    }
  }

  return items;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const res = await fetch(YOUTUBE_RSS, {
      headers: { "User-Agent": "Mozilla/5.0 (Lovable Edge Proxy)" },
    });

    if (!res.ok) {
      console.warn(`YouTube RSS error: ${res.status}`);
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

    const xml = await res.text();
    const items = parseAtom(xml);

    return new Response(JSON.stringify({ items }), {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=300, s-maxage=300",
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.error("YouTube feed exception:", msg);
    return new Response(
      JSON.stringify({ items: [], error: msg }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }
});
