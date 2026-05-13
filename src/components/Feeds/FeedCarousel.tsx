import { useEffect, useRef, useState, ReactNode } from "react";

interface FeedCarouselProps {
  children: ReactNode;
  speed?: number; // px per frame
  pauseOnHover?: boolean;
  paused?: boolean; // external pause control
}

/**
 * Horizontal auto-scrolling carousel wrapper for RSS feeds.
 * Loops continuously and pauses on hover or via the `paused` prop.
 */
export function FeedCarousel({
  children,
  speed = 0.5,
  pauseOnHover = true,
  paused = false,
}: FeedCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isPaused = paused || (pauseOnHover && isHovered);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let frameId: number;
    const tick = () => {
      if (!isPaused && el) {
        el.scrollLeft += speed;
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft = 0;
        }
      }
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPaused, speed]);

  return (
    <div
      ref={scrollRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex gap-3 md:gap-4 overflow-x-auto pb-4 scrollbar-hide"
      style={{ scrollBehavior: "auto" }}
    >
      {children}
      {/* Duplicate for seamless loop — hidden from a11y to avoid double-counting */}
      <div className="flex gap-3 md:gap-4" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

export function FeedSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-4 overflow-hidden pb-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex-shrink-0 w-48 bg-card rounded-sm overflow-hidden border border-border/30 animate-pulse"
        >
          <div className="w-full h-48 bg-muted" />
          <div className="p-3 space-y-2">
            <div className="h-4 bg-muted rounded w-3/4" />
            <div className="h-3 bg-muted rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function FeedError({ label }: { label: string }) {
  return (
    <div className="border border-border/30 rounded-sm p-6 text-center bg-card/50">
      <p className="text-sm text-muted-foreground font-mono">
        {label} — feed temporariamente indisponível
      </p>
    </div>
  );
}
