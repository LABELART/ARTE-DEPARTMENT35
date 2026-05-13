/**
 * SoundcloudJuicer — Iframe-based social feed via Juicer.io
 *
 * Aggregates Arte Department's social activity (incl. SoundCloud) through
 * the official Juicer feed. Includes skeleton loader, error/retry and
 * responsive height. Tokens: signal, card, border, muted.
 */
import { useEffect, useRef, useState } from "react";
import { RefreshCw, AlertTriangle } from "lucide-react";

const JUICER_URL = "https://www.juicer.io/api/feeds/artedepartment/iframe";

export function SoundcloudJuicer() {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [reloadKey, setReloadKey] = useState(0);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setStatus("loading");
    timeoutRef.current = window.setTimeout(() => {
      setStatus((s) => (s === "loading" ? "error" : s));
    }, 10000);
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

  return (
    <div className="w-full">
      <div className="relative w-full aspect-[4/3] xs:aspect-[3/2] sm:aspect-[16/9] md:aspect-[21/9] lg:aspect-[24/9] xl:aspect-[32/9] 2xl:aspect-[40/9] rounded-sm overflow-hidden border border-border/30 hover:border-signal/60 transition-all bg-card">
        {status === "loading" && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-card animate-pulse">
            <div className="w-16 h-16 rounded-full border-2 border-signal/30 border-t-signal animate-spin" />
            <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-mono">
              Loading broadcast feed…
            </p>
          </div>
        )}

        {status === "error" && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-card p-6 text-center">
            <AlertTriangle className="w-8 h-8 text-signal/70 mb-3" />
            <p className="text-sm text-foreground/80 mb-1 font-mono">Embed failed to load</p>
            <p className="text-[11px] text-muted-foreground mb-5 max-w-xs">
              The Juicer feed didn't respond. Check your connection and try again.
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

        <iframe
          key={reloadKey}
          src={JUICER_URL}
          title="Arte Department — Juicer social media feed"
          width="100%"
          height="100%"
          frameBorder="0"
          onLoad={handleLoad}
          onError={handleError}
          className="block w-full h-full bg-card relative z-0"
        />
      </div>
    </div>
  );
}

export default SoundcloudJuicer;
