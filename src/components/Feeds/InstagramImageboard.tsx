/**
 * InstagramImageboard — Auto-scroll horizontal carousel
 *
 * Features:
 * - Post count badge next to title
 * - Play/Pause + speed controls (Slow / Normal / Fast)
 * - Balanced tile widths across breakpoints
 * - Persistent "Open" CTA overlay on each tile (clear affordance)
 * - 16:9 tiles with object-cover
 * - Unified FEED_PLACEHOLDER fallback
 */
import { useEffect, useState } from "react";
import { Pause, Play, ExternalLink } from "lucide-react";
import { FeedCarousel, FeedSkeleton, FeedError } from "./FeedCarousel";
import { FEED_PLACEHOLDER, onFeedImgError } from "./feedPlaceholder";

interface RssItem {
  link: string;
  title: string;
  pubDate: string;
  thumbnail?: string;
  description?: string;
  enclosure?: { link?: string };
}

interface IgItem {
  link: string;
  title: string;
  image: string;
  pubDate: string;
}

const RSS_URL = "https://rss.app/feeds/IM7xrjJB1F70tig0.xml";

const SPEED_PRESETS = {
  slow: 0.3,
  normal: 0.8,
  fast: 1.6,
} as const;
type SpeedKey = keyof typeof SPEED_PRESETS;

function pickImage(it: RssItem): string {
  if (it.thumbnail && it.thumbnail.startsWith("http")) return it.thumbnail;
  if (it.enclosure?.link) return it.enclosure.link;
  const m = it.description?.match(/<img[^>]+src="([^"]+)"/i);
  if (m) return m[1];
  return FEED_PLACEHOLDER;
}

export function InstagramImageboard() {
  const [items, setItems] = useState<IgItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [paused, setPaused] = useState(false);
  const [speedKey, setSpeedKey] = useState<SpeedKey>("normal");

  const load = () => {
    setLoading(true);
    setError(false);
    fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_URL)}`)
      .then((r) => r.json())
      .then((data) => {
        const raw: RssItem[] = data.items || [];
        const mapped = raw
          .map((it) => ({
            link: it.link,
            title: it.title || "Instagram post",
            image: pickImage(it),
            pubDate: it.pubDate,
          }))
          .slice(0, 10);
        if (mapped.length === 0) {
          setError(true);
        } else {
          setItems(mapped);
        }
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

  const Header = ({ count }: { count?: number }) => (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <h3 className="text-xl md:text-2xl font-mono text-foreground flex items-center gap-3">
        INSTAGRAM — @ARTEDEPARTMENT
        {typeof count === "number" && (
          <span className="text-xs font-mono uppercase tracking-wider text-signal border border-signal/40 px-2 py-0.5 rounded-sm">
            {count} {count === 1 ? "post" : "posts"}
          </span>
        )}
      </h3>
      {typeof count === "number" && count > 0 && (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play carousel" : "Pause carousel"}
            className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider border border-border/50 hover:border-signal/60 hover:text-signal text-foreground/70 px-2.5 py-1 rounded-sm transition"
          >
            {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            {paused ? "Play" : "Pause"}
          </button>
          <div className="flex border border-border/50 rounded-sm overflow-hidden">
            {(Object.keys(SPEED_PRESETS) as SpeedKey[]).map((k) => (
              <button
                key={k}
                onClick={() => setSpeedKey(k)}
                className={`text-[10px] font-mono uppercase tracking-wider px-2 py-1 transition ${
                  speedKey === k
                    ? "bg-signal text-signal-foreground"
                    : "text-foreground/60 hover:text-signal"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="space-y-4">
        <Header />
        <FeedSkeleton count={6} />
      </div>
    );
  }

  if (error || items.length === 0) {
    return (
      <div className="space-y-4">
        <Header count={0} />
        <FeedError label="Instagram" />
        <div className="text-center">
          <button
            onClick={load}
            className="text-xs font-mono uppercase tracking-wider bg-signal text-signal-foreground px-4 py-2 rounded-sm hover:opacity-90 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Header count={items.length} />

      <FeedCarousel speed={SPEED_PRESETS[speedKey]} pauseOnHover paused={paused}>
        {items.map((item, i) => (
          <a
            key={i}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`group relative bg-card rounded-sm overflow-hidden border border-border/30 hover:border-signal/60 transition-all flex-shrink-0 ${
              i === 0
                ? "w-64 sm:w-80 md:w-[26rem]"
                : "w-52 sm:w-60 md:w-72"
            }`}
          >
            <div className="aspect-video">
              <img
                src={item.image || FEED_PLACEHOLDER}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={onFeedImgError}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>

            {/* Bottom gradient + caption */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/60 to-transparent p-3 pt-10">
              <p className="text-white text-xs font-medium line-clamp-2">{item.title}</p>
              {item.pubDate && (
                <p className="text-white/60 text-[10px] mt-1 font-mono">
                  {new Date(item.pubDate).toLocaleDateString("pt-BR")}
                </p>
              )}
            </div>

            {/* Persistent Open CTA (top-right) */}
            <div className="absolute top-2 right-2 inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-signal bg-black/70 border border-signal/50 px-2 py-1 rounded-sm backdrop-blur-sm group-hover:bg-signal group-hover:text-signal-foreground transition-colors">
              <ExternalLink className="w-3 h-3" />
              Open
            </div>

            {i === 0 && (
              <div className="absolute top-2 left-2">
                <span className="text-signal text-[10px] uppercase tracking-wider font-mono bg-black/70 px-2 py-1 rounded-sm border border-signal/40">
                  Latest
                </span>
              </div>
            )}
          </a>
        ))}
      </FeedCarousel>
    </div>
  );
}

export default InstagramImageboard;
