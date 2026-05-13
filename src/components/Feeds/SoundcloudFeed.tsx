import { useEffect, useState } from "react";
import { FeedCarousel, FeedSkeleton, FeedError } from "./FeedCarousel";

interface FeedItem {
  link: string;
  thumbnail: string;
  title: string;
  pubDate: string;
  description?: string;
}

export function SoundcloudFeed() {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    import("./fetchFeed").then(({ fetchFeed }) =>
      fetchFeed<{ status: string; items?: FeedItem[] }>("soundcloud-feed")
        .then((data) => {
          if (data.status !== "ok") throw new Error("bad status");
          setItems((data.items || []).slice(0, 15));
          setLoading(false);
        })
        .catch(() => {
          setError(true);
          setLoading(false);
        })
    );
  }, []);

  return (
    <div className="mb-10">
      <h3 className="text-xl md:text-2xl font-mono mb-4 text-foreground">SOUNDCLOUD</h3>
      {loading ? (
        <FeedSkeleton />
      ) : error || items.length === 0 ? (
        <FeedError label="SoundCloud" />
      ) : (
        <FeedCarousel>
          {items.map((item, i) => {
            const imgMatch = item.description?.match(/<img.*?src="(.*?)"/);
            const imgUrl =
              item.thumbnail ||
              (imgMatch ? imgMatch[1] : "https://placehold.co/200x200/1a1a1a/fff?text=ARTE+DEPARTMENT");

            return (
              <a
                key={i}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 w-48 bg-card rounded-sm overflow-hidden border border-border/30 hover:border-primary/60 transition-all hover:-translate-y-1 duration-500"
              >
                <img src={imgUrl} alt="" className="w-full h-48 object-cover" loading="lazy" />
                <div className="p-3">
                  <p className="text-sm font-medium line-clamp-2 text-foreground">{item.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(item.pubDate).toLocaleDateString("pt-BR")}
                  </p>
                </div>
              </a>
            );
          })}
        </FeedCarousel>
      )}
    </div>
  );
}
