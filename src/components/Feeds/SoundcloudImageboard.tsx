/**
 * SoundcloudImageboard — Mosaic layout with embedded SoundCloud playlist player
 *
 * Uses the reusable <SoundcloudEmbed/> for the "NEXT PHASE" playlist
 * (with skeleton, error/retry, and responsive heights), plus an optional
 * RSS-based grid of recent tracks below.
 *
 * Tokens: signal (neon green), card, border, muted.
 */
import { useEffect, useState } from "react";
import { FEED_PLACEHOLDER, onFeedImgError } from "./feedPlaceholder";
import { SoundcloudEmbed } from "./SoundcloudEmbed";

interface RssItem {
  link: string;
  title: string;
  pubDate: string;
  thumbnail?: string;
  description?: string;
  enclosure?: { link?: string };
}

interface ScItem {
  link: string;
  title: string;
  image: string;
  pubDate: string;
}

// User-supplied SoundCloud playlist (NEXT PHASE) — visual mode with autoplay
const PLAYLIST_EMBED_URL =
  "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/soundcloud%253Aplaylists%253A2225466815&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true";

// Native SoundCloud RSS via rss2json (public, no auth)
const RSS_URL = "https://feeds.soundcloud.com/users/soundcloud:users:7671755/sounds.rss";

function pickImage(it: RssItem): string {
  if (it.thumbnail && it.thumbnail.startsWith("http")) return it.thumbnail;
  if (it.enclosure?.link) return it.enclosure.link;
  const m = it.description?.match(/<img[^>]+src="([^"]+)"/i);
  return m ? m[1] : FEED_PLACEHOLDER;
}

export function SoundcloudImageboard() {
  const [items, setItems] = useState<ScItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_URL)}`)
      .then((r) => r.json())
      .then((data) => {
        const raw: RssItem[] = data.items || [];
        const mapped = raw
          .map((it) => ({
            link: it.link,
            title: it.title || "SoundCloud track",
            image: pickImage(it),
            pubDate: it.pubDate,
          }))
          .slice(0, 4);
        setItems(mapped);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="w-full space-y-4">
      <SoundcloudEmbed
        src={PLAYLIST_EMBED_URL}
        title="Arte Department — NEXT PHASE on SoundCloud"
        visual={true}
        credits={{
          artistLabel: "Arte Department",
          artistUrl: "https://soundcloud.com/artedepartment",
          setLabel: "NEXT PHASE",
          setUrl: "https://soundcloud.com/artedepartment/sets/next-phase",
        }}
      />

      {/* Optional grid of recent tracks (RSS fallback). Hidden when feed is empty. */}
      {!loading && items.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-card rounded-sm overflow-hidden border border-border/30 hover:border-signal/60 transition-all"
            >
              <div className="aspect-video">
                <img
                  src={item.image || FEED_PLACEHOLDER}
                  alt={item.title}
                  onError={onFeedImgError}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 p-2">
                <p className="text-white text-[11px] font-medium line-clamp-2">{item.title}</p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

