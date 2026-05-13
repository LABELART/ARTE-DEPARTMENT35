import { useState, useEffect, useRef, RefObject } from "react";

interface SectionBlurOptions {
  threshold?: number;
  blurIntensity?: number;
}

export const useSectionBlur = (
  ref: RefObject<HTMLElement>,
  options: SectionBlurOptions = {}
) => {
  const { threshold = 0.15, blurIntensity = 8 } = options;
  const [blurAmount, setBlurAmount] = useState(0);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const { intersectionRatio } = entry;
          
          // Calculate blur based on how much of the section is visible
          // Less visible = more blur (entering/exiting)
          if (intersectionRatio < threshold) {
            const progress = intersectionRatio / threshold;
            setBlurAmount((1 - progress) * blurIntensity);
            setOpacity(0.3 + progress * 0.7);
          } else {
            setBlurAmount(0);
            setOpacity(1);
          }
        });
      },
      {
        threshold: Array.from({ length: 20 }, (_, i) => i / 20),
        rootMargin: "-10% 0px -10% 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, threshold, blurIntensity]);

  return { blurAmount, opacity };
};

export default useSectionBlur;
