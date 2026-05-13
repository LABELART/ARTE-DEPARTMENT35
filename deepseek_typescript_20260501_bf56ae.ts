// supabase/functions/beatport-releases-feed/index.ts
import { corsHeaders } from "https://esm.sh/@supabase/supabase-js@2.95.0/cors";

const BEATPORT_URL = "https://www.beatport.com/label/arte-department/122854/releases";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // Busca a página de releases
    const res = await fetch(BEATPORT_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });

    if (!res.ok) {
      return new Response(
        JSON.stringify({ error: `Beatport error: ${res.status}` }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const html = await res.text();

    // Extrai dados do HTML (script JSON-LD ou regex)
    // O Beatport coloca dados estruturados no HTML
    const jsonMatch = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
    
    if (!jsonMatch) {
      // Fallback: extrair com regex básico
      const items = extractWithRegex(html);
      return new Response(JSON.stringify({ items }), {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
          "Cache-Control": "public, max-age=600, s-maxage=600",
        },
      });
    }

    const jsonData = JSON.parse(jsonMatch[1]);
    const releases = jsonData.itemListElement?.map((item: any) => ({
      id: item.url,
      url: item.url,
      title: item.name,
      image: item.image,
      date_published: item.datePublished || new Date().toISOString(),
    })) || [];

    return new Response(JSON.stringify({ items: releases }), {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=600, s-maxage=600",
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Failed to fetch Beatport" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

// Fallback: extração por regex se não achar JSON-LD
function extractWithRegex(html: string) {
  const items: any[] = [];
  
  // Procura por capas de release (geralmente em tags img com alt específico)
  const imgRegex = /<img[^>]+src="([^"]+)"[^>]+alt="([^"]+)"/g;
  let match;
  let count = 0;
  
  while ((match = imgRegex.exec(html)) !== null && count < 12) {
    const [_, src, alt] = match;
    if (src.includes('geo-media.beatport.com') || src.includes('cdn.beatport.com')) {
      items.push({
        id: `beatport-${count}`,
        url: `https://www.beatport.com/label/arte-department/122854/releases`,
        title: alt || 'New Release',
        image: src,
        date_published: new Date().toISOString(),
      });
      count++;
    }
  }
  
  return items;
}