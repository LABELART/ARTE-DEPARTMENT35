import { useEffect, useState } from "react";
import hero1Bg from "@/assets/hero-1-background.png";
import hero2Bg from "@/assets/hero-2-background.png";
import hero3Bg from "@/assets/hero-3-background.png";

type BackgroundVariant = 1 | 2 | 3 | 4 | 5 | 6 | "artists" | "releases" | "contact";

interface SectionBackgroundProps {
  variant: BackgroundVariant;
  opacity?: number;
  fixed?: boolean;
  parallax?: boolean;
  className?: string;
}

// Sequence: 1→2→3→3→2→1 for continuous visual flow
const backgrounds: Record<BackgroundVariant, string> = {
  1: hero1Bg, // Section 1 (Hero)
  2: hero2Bg, // Section 2 (System)
  3: hero3Bg, // Section 3 (Units)
  4: hero3Bg, // Section 4
  5: hero2Bg, // Section 5
  6: hero1Bg, // Section 6
  artists: hero2Bg,
  releases: hero3Bg,
  contact: hero1Bg,
};

const SectionBackground = ({ 
  variant, 
  opacity = 0.2, 
  fixed = false,
  parallax = true 
}: SectionBackgroundProps) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (!parallax || fixed) return;

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [parallax, fixed]);

  // Calculate parallax offset (slower movement for depth effect)
  const parallaxOffset = parallax && !fixed ? scrollY * 0.15 : 0;

  return (
    <>
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{
          opacity,
        }}
      >
        <div
          className="absolute inset-0 w-full h-[120%]"
          style={{
            backgroundImage: `url(${backgrounds[variant]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundAttachment: fixed ? 'fixed' : 'scroll',
            transform: parallax && !fixed ? `translateY(-${parallaxOffset}px)` : undefined,
            transition: 'transform 0.1s ease-out',
          }}
        />
      </div>
      {/* Subtle overlay for readability */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{ 
          background: 'linear-gradient(to bottom, transparent 0%, hsl(var(--background) / 0.1) 100%)' 
        }} 
      />
    </>
  );
};

export default SectionBackground;
