import { Link, useLocation, useNavigate } from "react-router-dom";
import SocialIcons from "./SocialIcons";
import iconHomeBack from "@/assets/icon-home-back.png";
import { ArrowLeft } from "lucide-react";
const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";
  const handleGoBack = () => {
    navigate(-1);
  };
  return <footer className="border-t border-border">
      <div className="container mx-auto lg:px-12 px-6 py-8 pb-10">
        <div className="flex flex-col items-center gap-8 opacity-90 py-0 px-0 my-0">
          {/* Social Icons */}
          <SocialIcons size="sm" />

          {/* Back Button - only on internal pages */}
          {!isHomePage && <button onClick={handleGoBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300" aria-label="Go back to previous page">
              <ArrowLeft size={16} />
              <span className="text-caption uppercase tracking-wider">Back</span>
            </button>}

          {/* Home Button - all pages */}
          <Link to="/" className="home-symbol" aria-label="Return to home">
            <img alt="Home" className="h-28 w-auto transition-opacity duration-300 opacity-95 object-scale-down" src="/lovable-uploads/ab82b716-5f38-42d1-aff0-9d1908c233b1.jpg" />
          </Link>

          {/* Copyright */}
          <p className="text-caption text-muted-foreground">
            © {currentYear} Arte Department
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;