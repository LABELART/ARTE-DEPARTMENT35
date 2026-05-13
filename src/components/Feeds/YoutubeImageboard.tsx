/**
 * YoutubeImageboard — Mosaic layout (Hero + 2x2 grid)
 *
 * Layout rules:
 * - All tiles use `aspect-video` (16:9) with `object-cover` to avoid squares/distortion.
 * - Hero = first item (left, full height). Grid 2x2 = next 4 items (right).
 * - Responsive: single-column stacks on mobile; 2-column split from md+.
 *
 * Color tokens:
 * - Accent color (neon green) comes from `--signal` defined in src/index.css (dark mode).
 * - Use `signal` Tailwind color (e.g. text-signal, border-signal/50) — never hardcode hex.
 */
import { useEffect, useState } from "react";
import { fetchFeed } from "./fetchFeed";
import { FEED_PLACEHOLDER, onFeedImgError } from "./feedPlaceholder";

interface YoutubeItem {
  id: string;
  url: string;
  title: string;
  image: string;
  date_published: string;
  content_text?: string;
}

interface FeedResponse {
  items?: YoutubeItem[];
}

export function YoutubeImageboard() {
  const [items, setItems] = useState<YoutubeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = () => {
    setLoading(true);
    setError(false);
    fetchFeed<FeedResponse>("youtube-feed")
      .then((data) => {
        setItems((data.items || []).slice(0, 5));
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="aspect-video animate-pulse bg-muted rounded-sm" />
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-video animate-pulse bg-muted rounded-sm" />
          ))}
        </div>
      </div>
    );
  }

  if (error || items.length === 0) {
    return (
      <div className="border border-border/30 rounded-sm p-8 text-center bg-card/50">
        <p className="text-sm text-muted-foreground font-mono mb-3">
          YouTube feed temporariamente indisponível
        </p>
        <button
          onClick={load}
          className="text-xs font-mono uppercase tracking-wider bg-signal text-signal-foreground px-4 py-2 rounded-sm hover:opacity-90 transition"
        >
          Retry
        </button>
      </div>
    );
  }

  const [heroItem, ...rest] = items;
  const gridItems = rest.slice(0, 4);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* HERO */}
        <a
          href={heroItem.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative bg-card rounded-sm overflow-hidden border border-border/30 hover:border-signal/60 transition-all"
        >
          <div className="aspect-video">
            <img
              src={heroItem.image || FEED_PLACEHOLDER}
              alt={heroItem.title}
              onError={onFeedImgError}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 flex flex-col justify-end p-6">
            <span className="text-signal text-xs uppercase tracking-wider font-mono mb-2">
              Featured
            </span>
            <h3 className="text-white text-lg md:text-xl font-semibold line-clamp-2">
              {heroItem.title}
            </h3>
          </div>
        </a>

        {/* 2x2 GRID */}
        <div className="grid grid-cols-2 gap-4">
          {gridItems.map((item) => (
            <a
              key={item.id}
              href={item.url}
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
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-xs font-mono uppercase tracking-wider text-signal border border-signal/60 px-3 py-1.5 rounded-sm backdrop-blur-sm">
                  Watch
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black to-transparent">
                <p className="text-white text-xs font-medium line-clamp-1">{item.title}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
