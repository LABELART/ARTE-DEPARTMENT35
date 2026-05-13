import { useRef, ReactNode } from "react";
import { useSectionBlur } from "@/hooks/useSectionBlur";

interface SectionBlurWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

const SectionBlurWrapper = ({
  children,
  className = "",
  id,
}: SectionBlurWrapperProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { blurAmount, opacity } = useSectionBlur(sectionRef, {
    threshold: 0.2,
    blurIntensity: 6,
  });

  return (
    <section
      ref={sectionRef}
      id={id}
      className={className}
      style={{
        filter: blurAmount > 0 ? `blur(${blurAmount}px)` : "none",
        opacity,
        transition: "filter 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {children}
    </section>
  );
};

export default SectionBlurWrapper;
