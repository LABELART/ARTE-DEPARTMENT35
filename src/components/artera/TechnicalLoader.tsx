import { useEffect, useState } from "react";

const CHARS = "0123456789ABCDEF";

const TechnicalLoader = () => {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    const generateLine = () =>
      Array.from({ length: 32 }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join("");

    setLines(Array.from({ length: 4 }, generateLine));

    const interval = setInterval(() => {
      setLines((prev) => {
        const next = [...prev];
        const idx = Math.floor(Math.random() * next.length);
        next[idx] = generateLine();
        return next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-mono text-[9px] md:text-[10px] tracking-wider text-primary/40 leading-relaxed select-none">
      {lines.map((line, i) => (
        <div key={i} className="flex gap-3 items-center">
          <span className="text-muted-foreground/30">0x{i.toString(16).padStart(2, "0")}</span>
          <span className="truncate">{line}</span>
          <span className="w-2 h-2 bg-primary/60 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
        </div>
      ))}
    </div>
  );
};

export default TechnicalLoader;
