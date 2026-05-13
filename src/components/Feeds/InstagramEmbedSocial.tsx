/**
 * InstagramEmbedSocial — Official EmbedSocial hashtag widget (script-based).
 *
 * Loads EmbedSocial's ht.js script and renders only the media carousel,
 * with header, branding, backgrounds, borders and navigation arrows hidden
 * via injected CSS. Cards remain fully clickable (lightbox preserved).
 */
import { useEffect } from "react";

const WIDGET_REF = "9e7655fa46482ba854466f1492e8670658d63f55";
const SCRIPT_ID = "EmbedSocialHashtagScript";
const STYLE_ID = "embedsocial-cleanup-styles";

const CLEANUP_CSS = `
  /* Transparent container */
  .embedsocial-hashtag,
  .embedsocial-hashtag *,
  .embedsocial-hashtag iframe,
  .embedsocial-hashtag .es-layout-wrapper,
  .embedsocial-hashtag .es-header,
  .embedsocial-hashtag .es-footer,
  .embedsocial-hashtag .es-slider,
  .embedsocial-hashtag .es-slider-wrapper {
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none !important;
    border: 0 !important;
  }

  /* Hide widget header (title, author, CTA) */
  .embedsocial-hashtag .es-header,
  .embedsocial-hashtag .es-widget-header,
  .embedsocial-hashtag .es-header-info,
  .embedsocial-hashtag .es-header-title,
  .embedsocial-hashtag .es-header-author,
  .embedsocial-hashtag .es-header-cta,
  .embedsocial-hashtag .es-header-buttons,
  .embedsocial-hashtag .es-cta,
  .embedsocial-hashtag .es-load-more,
  .embedsocial-hashtag .feed-powered-by-es,
  .embedsocial-hashtag .es-widget-branding,
  .embedsocial-hashtag .es-footer {
    display: none !important;
    visibility: hidden !important;
    height: 0 !important;
  }

  /* Hide carousel navigation arrows / dots */
  .embedsocial-hashtag .slick-prev,
  .embedsocial-hashtag .slick-next,
  .embedsocial-hashtag .slick-arrow,
  .embedsocial-hashtag .slick-dots,
  .embedsocial-hashtag .es-slider-arrow,
  .embedsocial-hashtag .es-arrow,
  .embedsocial-hashtag [class*="arrow"],
  .embedsocial-hashtag [class*="Arrow"] {
    display: none !important;
    opacity: 0 !important;
    pointer-events: none !important;
  }
`;

export function InstagramEmbedSocial() {
  useEffect(() => {
    // Inject cleanup styles once
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.innerHTML = CLEANUP_CSS;
      document.head.appendChild(style);
    }

    // Load EmbedSocial script once; if already present, ask it to re-render
    const existing = document.getElementById(SCRIPT_ID);
    if (!existing) {
      const js = document.createElement("script");
      js.id = SCRIPT_ID;
      js.src = "https://embedsocial.com/cdn/ht.js";
      js.async = true;
      document.head.appendChild(js);
    } else {
      // @ts-expect-error EmbedSocial global init
      if (typeof window.EmbedSocialHashtagScript?.init === "function") {
        // @ts-expect-error EmbedSocial global init
        window.EmbedSocialHashtagScript.init();
      }
    }
  }, []);

  return (
    <div className="w-full bg-transparent">
      <div
        className="embedsocial-hashtag w-full bg-transparent"
        data-ref={WIDGET_REF}
      />
    </div>
  );
}

export default InstagramEmbedSocial;
