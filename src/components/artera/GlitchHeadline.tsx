import { motion } from "framer-motion";

interface GlitchHeadlineProps {
  children: React.ReactNode;
  className?: string;
}

const GlitchHeadline = ({ children, className = "" }: GlitchHeadlineProps) => {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className={`relative inline-block ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {/* Glitch layers */}
      <span
        aria-hidden="true"
        className="absolute inset-0 z-0 text-primary/40 mix-blend-screen animate-[glitch-1_4s_infinite_steps(2,end)]"
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 z-0 text-foreground/20 mix-blend-screen animate-[glitch-2_5s_infinite_steps(2,end)]"
      >
        {children}
      </span>
    </motion.h1>
  );
};

export default GlitchHeadline;
