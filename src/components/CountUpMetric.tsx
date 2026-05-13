import { useCountUp } from "@/hooks/useCountUp";
interface CountUpMetricProps {
  value: string;
  label: string;
  delay?: number;
}
const parseValue = (value: string): {
  number: number;
  suffix: string;
  prefix: string;
} => {
  // Handle values like "7.4M", "600K", "170", "50+", "25+"
  const match = value.match(/^([0-9.]+)([KMB+]*)$/i);
  if (!match) {
    return {
      number: 0,
      suffix: "",
      prefix: ""
    };
  }
  const numericPart = parseFloat(match[1]);
  const suffix = match[2] || "";

  // Convert to actual number for animation
  let multiplier = 1;
  if (suffix.toUpperCase().includes("M")) {
    multiplier = 10; // We'll animate to 74 and show as 7.4M
  } else if (suffix.toUpperCase().includes("K")) {
    multiplier = 1; // Animate to 600 for 600K
  }
  const cleanSuffix = suffix.replace(/[0-9.]/g, "");
  return {
    number: numericPart * multiplier,
    suffix: cleanSuffix,
    prefix: ""
  };
};
const formatDisplayValue = (count: number, originalValue: string): string => {
  // Match the original format
  if (originalValue.includes("M")) {
    return `${(count / 10).toFixed(1)}M+`;
  }
  if (originalValue.includes("K")) {
    return `${count}K+`;
  }
  if (originalValue.includes("+")) {
    return `${count}+`;
  }
  return count.toString();
};
const CountUpMetric = ({
  value,
  label,
  delay = 0
}: CountUpMetricProps) => {
  const {
    number
  } = parseValue(value);
  const {
    count,
    elementRef
  } = useCountUp({
    end: number,
    duration: 2000
  });
  const displayValue = formatDisplayValue(count, value);
  return <div ref={elementRef} className="reveal" style={{
    animationDelay: `${delay}s`
  }}>
      <p className="text-4xl md:text-5xl lg:text-6xl tracking-tight mb-2 text-[#36d941] font-medium">
        {displayValue}
      </p>
      <p className="text-caption">{label}</p>
    </div>;
};
export default CountUpMetric;