/**
 * SoundcloudEmbed — Reusable, responsive SoundCloud iframe player.
 *
 * Features:
 * - Skeleton loader while iframe initializes
 * - Error state with retry button (when iframe fails to load within timeout)
 * - Responsive aspect ratio: smaller on mobile, taller on desktop (visual mode)
 * - Optional credits line below player
 * - Tokens: signal (neon green), card, border, muted
 */
import { useEffect, useRef, useState } from "react";
import { RefreshCw, AlertTriangle } from "lucide-react";

interface SoundcloudEmbedProps {
  /** Full SoundCloud widget URL (https://w.soundcloud.com/player/?url=...) */
  src: string;
  /** Accessible iframe title */
  title: string;
  /** Optional credit links shown below player */
  credits?: {
    artistLabel: string;
    artistUrl: string;
    setLabel: string;
    setUrl: string;
  };
  /** Visual (cover-art) mode — taller on desktop */
  visual?: boolean;
}

export function SoundcloudEmbed({ src, title, credits, visual = true }: SoundcloudEmbedProps) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [reloadKey, setReloadKey] = useState(0);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setStatus("loading");
    // If iframe doesn't fire `onLoad` within 8s, treat as error.
    timeoutRef.current = window.setTimeout(() => {
      setStatus((s) => (s === "loading" ? "error" : s));
    }, 8000);
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [reloadKey]);

  const handleLoad = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setStatus("ready");
  };

  const handleError = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setStatus("error");
  };

  const handleRetry = () => setReloadKey((k) => k + 1);

  // Responsive heights — visual mode shows artwork, needs more vertical space
  const heightClass = visual
    ? "h-[320px] sm:h-[400px] md:h-[450px] lg:h-[500px]"
    : "h-[180px] sm:h-[200px] md:h-[220px]";

  return (
    <div className="w-full space-y-2">
      <div
        className={`relative w-full ${heightClass} rounded-sm overflow-hidden border border-border/30 hover:border-signal/60 transition-all bg-card`}
      >
        {/* Skeleton */}
        {status === "loading" && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-card animate-pulse">
            <div className="w-16 h-16 rounded-full border-2 border-signal/30 border-t-signal animate-spin" />
            <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-mono">
              Loading broadcast…
            </p>
          </div>
        )}

        {/* Error state */}
        {status === "error" && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-card p-6 text-center">
            <AlertTriangle className="w-8 h-8 text-signal/70 mb-3" />
            <p className="text-sm text-foreground/80 mb-1 font-mono">Embed failed to load</p>
            <p className="text-[11px] text-muted-foreground mb-5 max-w-xs">
              The SoundCloud player didn't respond. Check your connection and try again.
            </p>
            <button
              onClick={handleRetry}
              className="inline-flex items-center gap-2 px-4 py-2 border border-signal/50 text-signal hover:bg-signal/10 transition-colors text-xs uppercase tracking-[0.2em] font-mono rounded-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry
            </button>
          </div>
        )}

        {/* Iframe */}
        <iframe
          key={reloadKey}
          width="100%"
          height="100%"
          scrolling="no"
          frameBorder="no"
          allow="autoplay"
          src={src}
          title={title}
          onLoad={handleLoad}
          onError={handleError}
          className="block w-full h-full bg-card relative z-0"
        />
      </div>

      {credits && (
        <div className="text-[10px] text-muted-foreground/70 px-1 font-mono truncate">
          <a
            href={credits.artistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-signal transition-colors"
          >
            {credits.artistLabel}
          </a>
          {" · "}
          <a
            href={credits.setUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-signal transition-colors"
          >
            {credits.setLabel}
          </a>
        </div>
      )}
    </div>
  );
}
