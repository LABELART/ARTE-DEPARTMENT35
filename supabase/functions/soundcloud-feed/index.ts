import { corsHeaders } from "https://esm.sh/@supabase/supabase-js@2.95.0/cors";

// SoundCloud RSS — proxied and parsed server-side to avoid rss2json failures
const FEED_URL = "https://feeds.soundcloud.com/users/soundcloud:users:7671755/sounds.rss";

interface ParsedItem {
  title: string;
  link: string;
  pubDate: string;
  thumbnail: string;
  description: string;
  author: string;
}

function extractTag(xml: string, tag: string): string {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i");
  const m = xml.match(re);
  if (!m) return "";
  return m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").trim();
}

function extractAttr(xml: string, tag: string, attr: string): string {
  const re = new RegExp(`<${tag}[^>]*${attr}="([^"]+)"[^>]*\\/?>`, "i");
  const m = xml.match(re);
  return m ? m[1] : "";
}

function parseRss(xml: string): ParsedItem[] {
  const itemBlocks = xml.match(/<item\b[\s\S]*?<\/item>/g) || [];
  return itemBlocks.map((block) => {
    const description = extractTag(block, "description");
    const imgMatch = description.match(/<img[^>]+src="([^"]+)"/i);
    const mediaThumb = extractAttr(block, "media:thumbnail", "url");
    const itunesImg = extractAttr(block, "itunes:image", "href");
    const enclosureUrl = extractAttr(block, "enclosure", "url");
    const enclosureType = extractAttr(block, "enclosure", "type");
    // Prefer image-type enclosures; fall back to media/itunes/desc img
    const isImgEnclosure = enclosureType.startsWith("image/");
    return {
      title: extractTag(block, "title"),
      link: extractTag(block, "link"),
      pubDate: extractTag(block, "pubDate"),
      thumbnail:
        mediaThumb ||
        itunesImg ||
        (isImgEnclosure ? enclosureUrl : "") ||
        (imgMatch ? imgMatch[1] : ""),
      description,
      author: extractTag(block, "itunes:author") || extractTag(block, "dc:creator") || "",
    };
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const res = await fetch(FEED_URL, {
      headers: { "User-Agent": "Mozilla/5.0 (Lovable Edge Proxy)" },
    });

    if (!res.ok) {
      return new Response(JSON.stringify({ status: "error", error: `Upstream: ${res.status}` }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const xml = await res.text();
    const items = parseRss(xml);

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
    return new Response(JSON.stringify({ status: "error", error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
