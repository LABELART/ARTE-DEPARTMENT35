import { useEffect, useState } from "react";
import heroLogo from "@/assets/hero-logo.png";
import sectionBg1 from "@/assets/section-bg-1.png";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background removed */}

      {/* Logo central - subtle parallax */}
      <div 
        className="relative z-10 flex items-center justify-center px-6 transition-transform duration-100"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      >
        <img
          src={heroLogo}
          alt="ARTE DEPARTMENT"
          width={1300}
          height={488}
          fetchPriority="high"
          className="
            w-full
            max-w-[900px]
            md:max-w-[1100px]
            lg:max-w-[1300px]
            h-auto
            animate-float
            drop-shadow-[0_0_60px_rgba(255,255,255,0.25)]
          "
        />
      </div>

      {/* Scroll indicator */}
      <div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 transition-opacity duration-300"
        style={{ opacity: Math.max(0, 0.7 - scrollY * 0.005) }}
      >
        <div className="w-px h-16 bg-foreground/40" />
        <span className="text-xs tracking-widest rotate-90 text-muted-foreground">
          SCROLL
        </span>
      </div>
    </section>
  );
};

export default Hero;
