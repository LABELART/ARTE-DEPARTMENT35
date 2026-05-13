// supabase/functions/youtube-feed/index.ts
import { corsHeaders } from "https://esm.sh/@supabase/supabase-js@2.95.0/cors";

// RSS OFICIAL DO YOUTUBE (nunca expira, não depende de terceiros)
const YOUTUBE_RSS = "https://www.youtube.com/feeds/videos.xml?channel_id=UCd678e4yKwL433Q4FDZdYbA";
const RSS2JSON = "https://api.rss2json.com/v1/api.json";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // Busca o RSS oficial e converte pra JSON
    const apiUrl = `${RSS2JSON}?rss_url=${encodeURIComponent(YOUTUBE_RSS)}`;
    
    const res = await fetch(apiUrl, {
      headers: { "User-Agent": "Mozilla/5.0 (Lovable Edge Proxy)" },
    });

    if (!res.ok) {
      return new Response(
        JSON.stringify({ error: `YouTube RSS error: ${res.status}` }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await res.json();

    // Transforma no formato que teu componente espera
    const items = data.items.map((item: any) => ({
      id: item.guid || item.link,
      url: item.link,
      title: item.title,
      image: item.thumbnail,
      date_published: item.pubDate,
      author: item.author,
    }));

    return new Response(JSON.stringify({ items }), {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=300, s-maxage=300",
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Failed to fetch YouTube feed" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});