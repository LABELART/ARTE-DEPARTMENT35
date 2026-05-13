import { useEffect, useState } from "react";
import { FeedCarousel, FeedSkeleton, FeedError } from "./FeedCarousel";

interface FeedItem {
  link: string;
  thumbnail: string;
  title: string;
  pubDate: string;
  description?: string;
}

export function InstagramFeed() {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const RSS_URL = "https://rss.app/feeds/IM7xrjJB1F70tig0.xml";

  useEffect(() => {
    fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_URL)}`)
      .then((res) => res.json())
      .then((data) => {
        setItems((data.items || []).slice(0, 15));
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  return (
    <div className="mb-10">
      <h3 className="text-xl md:text-2xl font-mono mb-4 text-foreground">INSTAGRAM</h3>
      {loading ? (
        <FeedSkeleton />
      ) : error || items.length === 0 ? (
        <FeedError label="Instagram" />
      ) : (
        <FeedCarousel>
          {items.map((item, i) => (
            <a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 w-48 bg-card rounded-sm overflow-hidden border border-border/30 hover:border-primary/60 transition-all hover:-translate-y-1 duration-500"
            >
              <img src={item.thumbnail} alt="" className="w-full h-48 object-cover" loading="lazy" />
              <div className="p-3">
                <p className="text-sm font-medium line-clamp-2 text-foreground">{item.title}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(item.pubDate).toLocaleDateString("pt-BR")}
                </p>
              </div>
            </a>
          ))}
        </FeedCarousel>
      )}
    </div>
  );
}
