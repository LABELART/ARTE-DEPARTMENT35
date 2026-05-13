import { LucideIcon } from "lucide-react";
import releaseComingSoon from "@/assets/release-coming-soon.jpg";
type AccessState = "active" | "upcoming" | "closed";
interface AccessCycleCardProps {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  state: AccessState;
  loadingProgress: number; // 0-100
  onClick?: () => void;
}
const AccessCycleCard = ({
  title,
  subtitle,
  icon: Icon,
  state,
  loadingProgress,
  onClick
}: AccessCycleCardProps) => {
  const isClickable = state === "active";

  // Generate loading bar visualization
  const totalBars = 10;
  const filledBars = Math.round(loadingProgress / 100 * totalBars);
  const loadingBar = "▓".repeat(filledBars) + "░".repeat(totalBars - filledBars);
  const stateStyles = {
    active: {
      wrapper: "opacity-100 cursor-pointer",
      glow: "shadow-[0_0_30px_-5px_hsl(var(--signal)/0.3)]",
      hover: "hover:scale-[1.02] hover:shadow-[0_0_40px_-5px_hsl(var(--signal)/0.4)]",
      image: "opacity-90"
    },
    upcoming: {
      wrapper: "opacity-70 cursor-default",
      glow: "",
      hover: "",
      image: "opacity-60"
    },
    closed: {
      wrapper: "opacity-45 cursor-default",
      glow: "",
      hover: "",
      image: "opacity-40"
    }
  };
  const styles = stateStyles[state];
  return <div className={`group reveal transition-all duration-500 ease-smooth ${styles.wrapper} ${isClickable ? styles.hover : ""}`} onClick={isClickable ? onClick : undefined} role={isClickable ? "button" : undefined} tabIndex={isClickable ? 0 : undefined}>
      {/* Cover with green glow behind */}
      <div className="relative mb-4">
        {/* Green glow BEHIND image */}
        <div className={`absolute -inset-2 bg-[#3ad945]/15 blur-xl transition-opacity duration-500 ${state === "active" ? "opacity-100" : "opacity-0"}`} />
        
        <div className="aspect-square overflow-hidden bg-card relative text-sm">
          <img src={releaseComingSoon} alt={title} className={`w-full h-full object-cover transition-opacity duration-500 ${styles.image}`} />
          {/* Centered Icon Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <Icon strokeWidth={1} className="w-12 h-12 mx-0 px-0 pb-0 text-[#38d63d] my-[149px] mb-[55px] mt-[240px] opacity-75" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-1">
        <h3 className="text-label">{title}</h3>
        <p className="text-caption opacity-70">{subtitle}</p>
      </div>

      {/* Loading Indicator - Below the card */}
      <div className="mt-4 pt-3 border-t border-border/30">
        
        
      </div>
    </div>;
};
export default AccessCycleCard;