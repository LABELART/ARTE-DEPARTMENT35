/**
 * Unified fallback image for all feed imageboards (Instagram, YouTube, SoundCloud, Beatport).
 *
 * Used when an item has no thumbnail, enclosure, or extractable image.
 * Inline SVG data URI — zero network cost, works offline, matches signal/dark aesthetic.
 *
 * Usage:
 *   <img src={item.image || FEED_PLACEHOLDER} onError={onFeedImgError} />
 */

export const FEED_PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0a0a0a"/>
      <stop offset="100%" stop-color="#141414"/>
    </linearGradient>
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M20 0H0V20" fill="none" stroke="#39db41" stroke-opacity="0.08" stroke-width="0.5"/>
    </pattern>
  </defs>
  <rect width="320" height="180" fill="url(#g)"/>
  <rect width="320" height="180" fill="url(#grid)"/>
  <g fill="none" stroke="#39db41" stroke-opacity="0.55" stroke-width="1">
    <rect x="130" y="70" width="60" height="40" rx="2"/>
    <path d="M152 82l18 8-18 8z" fill="#39db41" fill-opacity="0.55" stroke="none"/>
  </g>
  <text x="160" y="135" text-anchor="middle"
        font-family="ui-monospace, SFMono-Regular, Menlo, monospace"
        font-size="9" letter-spacing="2" fill="#39db41" fill-opacity="0.7">
    ARTE DEPARTMENT
  </text>
  <text x="160" y="150" text-anchor="middle"
        font-family="ui-monospace, SFMono-Regular, Menlo, monospace"
        font-size="7" letter-spacing="1.5" fill="#888">
    NO PREVIEW AVAILABLE
  </text>
</svg>`
  );

/**
 * onError handler — swap broken/blocked images (CDN expired, CORS, 403) with the placeholder.
 * Guards against infinite loops by clearing the handler after first replacement.
 */
export function onFeedImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.src === FEED_PLACEHOLDER) return;
  img.onerror = null;
  img.src = FEED_PLACEHOLDER;
}
