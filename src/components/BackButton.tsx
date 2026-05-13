import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
interface BackButtonProps {
  className?: string;
}
const BackButton = ({
  className = ""
}: BackButtonProps) => {
  const navigate = useNavigate();
  return <button onClick={() => navigate(-1)} className={`flex items-center gap-2 text-label opacity-60 hover:opacity-100 transition-opacity duration-300 ${className}`} aria-label="Go back">
      <ArrowLeft size={16} className="w-[25px] h-[27px] mb-0 px-0 py-0 pr-0 bg-[#48e048] text-[#040104] opacity-100" />
      <span>​</span>
    </button>;
};
export default BackButton;