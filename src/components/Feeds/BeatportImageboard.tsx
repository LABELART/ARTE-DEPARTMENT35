/**
 * BeatportImageboard — Mosaic layout com auto-scroll horizontal
 *
 * Layout:
 * - Hero (primeiro item) + Grid 2x2 (próximos 4 itens)
 * - Auto-scroll horizontal contínuo com FeedCarousel
 * - Todas as tiles 16:9 aspect-video com object-cover
 * - Cores do sistema: text-signal, border-signal (neon green)
 */
import { useEffect, useState } from "react";
import { fetchFeed } from "./fetchFeed";
import { FeedCarousel, FeedSkeleton, FeedError } from "./FeedCarousel";
import { FEED_PLACEHOLDER, onFeedImgError } from "./feedPlaceholder";

interface BeatportItem {
  url: string;
  image?: string;
  title: string;
  date_published: string;
}

interface FeedResponse {
  items?: BeatportItem[];
}

export function BeatportImageboard() {
  const [items, setItems] = useState<BeatportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = () => {
    setLoading(true);
    setError(false);
    fetchFeed<FeedResponse>("beatport-feed")
      .then((data) => {
        setItems((data.items || []).slice(0, 10));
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
      <div className="space-y-4">
        <h3 className="text-xl md:text-2xl font-mono mb-4 text-foreground">
          BEATPORT — TIMELESS FREQUENCY
        </h3>
        <FeedSkeleton count={6} />
      </div>
    );
  }

  if (error || items.length === 0) {
    return (
      <div className="space-y-4">
        <h3 className="text-xl md:text-2xl font-mono mb-4 text-foreground">
          BEATPORT — TIMELESS FREQUENCY
        </h3>
        <FeedError label="Beatport" />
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

  // Dividir items: hero (1) + grid items
  const [heroItem, ...gridItems] = items;
  const displayItems = [heroItem, ...gridItems.slice(0, 4)];

  // Featured embed track ID (Beatport)
  const FEATURED_EMBED_ID = "19549056";

  return (
    <div className="space-y-4">
      <h3 className="text-xl md:text-2xl font-mono mb-4 text-foreground">
        BEATPORT — TIMELESS FREQUENCY
      </h3>

      {/* Featured row: hero card + Beatport embed side-by-side */}
      {heroItem && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <a
            href={heroItem.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-card rounded-sm overflow-hidden border border-border/30 hover:border-signal/60 transition-all"
          >
            <div className="w-full aspect-video overflow-hidden">
              <img
                src={heroItem.image || FEED_PLACEHOLDER}
                alt={heroItem.title}
                onError={onFeedImgError}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="absolute top-3 left-3">
              <span className="text-signal text-xs uppercase tracking-wider font-mono bg-black/60 px-2 py-1 rounded-sm border border-signal/40">
                Featured
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white text-sm font-medium line-clamp-2">{heroItem.title}</p>
              <p className="text-white/60 text-[10px] mt-1 font-mono">
                {new Date(heroItem.date_published).toLocaleDateString("pt-BR")}
              </p>
            </div>
          </a>

          <div className="bg-card rounded-sm overflow-hidden border border-border/30 flex items-center justify-center p-2">
            <iframe
              src={`https://embed.beatport.com/?id=${FEATURED_EMBED_ID}&type=track`}
              width="100%"
              height="162"
              frameBorder="0"
              scrolling="no"
              style={{ maxWidth: "600px" }}
              title="Beatport featured track"
            />
          </div>
        </div>
      )}

      {/* Carousel: remaining items, all 16:9 */}
      <FeedCarousel speed={0.8} pauseOnHover={true}>
        {gridItems.slice(0, 8).map((item, i) => (
          <a
            key={i}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-card rounded-sm overflow-hidden border border-border/30 hover:border-signal/60 transition-all flex-shrink-0 w-56 sm:w-64 md:w-72 lg:w-80"
          >
            <div className="w-full aspect-video overflow-hidden">
              <img
                src={item.image || FEED_PLACEHOLDER}
                alt={item.title}
                onError={onFeedImgError}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
              <p className="text-white text-xs font-medium line-clamp-2">{item.title}</p>
              <p className="text-white/60 text-[10px] mt-1 font-mono">
                {new Date(item.date_published).toLocaleDateString("pt-BR")}
              </p>
            </div>
          </a>
        ))}
      </FeedCarousel>
    </div>
  );
}

export default BeatportImageboard;
