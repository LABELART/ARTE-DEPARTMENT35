import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Plus } from "lucide-react";

type NavChild = { label: string; href: string; anchor: string | null };
type NavItem = { label: string; href: string; anchor: string | null; children?: NavChild[] };

const navItems: NavItem[] = [
  {
    label: "System",
    href: "/#system",
    anchor: "#system",
    children: [
      { label: "Contact", href: "/contact", anchor: null },
      { label: "Units", href: "/#units", anchor: "#units" },
    ],
  },
  {
    label: "Releases",
    href: "/releases",
    anchor: null,
    children: [{ label: "Input Label", href: "/workship-records", anchor: null }],
  },
  {
    label: "Artera 128",
    href: "/artera-128",
    anchor: null,
    children: [{ label: "Sensory Beat", href: "/sensory-beat", anchor: null }],
  },
  {
    label: "Interplay",
    href: "/inner-circle",
    anchor: null,
    children: [{ label: "No Sleep Unit", href: "/no-sleep", anchor: null }],
  },
  {
    label: "Signal",
    href: "/signal",
    anchor: null,
    children: [{ label: "Credentials", href: "/credentials", anchor: null }],
  },
];

// Letter-by-letter slot machine animation
const SlotMachineText = ({ text }: { text: string }) => (
  <span className="inline-flex">
    {text.split("").map((char, index) => (
      <span
        key={index}
        className="nav-letter-slot inline-block relative overflow-hidden"
        style={{ animationDelay: `${index * 40}ms`, height: "1.2em" }}
      >
        <span className="nav-letter-original block transition-transform duration-500" style={{ transitionDelay: `${index * 40}ms` }}>
          {char === " " ? "\u00A0" : char}
        </span>
        <span
          className="nav-letter-clone absolute left-0 top-full block transition-transform duration-500"
          style={{ transitionDelay: `${index * 40}ms`, color: "#39db41" }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      </span>
    ))}
  </span>
);

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
    setOpenMobileGroup(null);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavClick = (e: React.MouseEvent, item: { href: string; anchor: string | null }) => {
    if (item.anchor && location.pathname === "/") {
      e.preventDefault();
      const element = document.querySelector(item.anchor);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    } else if (item.anchor) {
      e.preventDefault();
      navigate("/");
      setTimeout(() => {
        const element = document.querySelector(item.anchor!);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  const isActive = (item: NavItem) =>
    location.pathname === item.href ||
    (item.anchor && location.pathname === "/" && location.hash === item.anchor) ||
    item.children?.some((c) => location.pathname === c.href);

  return (
    <>
      <div className={`fixed top-0 left-0 right-0 h-20 z-40 pointer-events-none transition-all duration-500 ${isScrolled ? "backdrop-blur-sm" : ""}`} />

      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-smooth ${isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border/30" : ""}`}>
        <nav className="container mx-auto lg:px-12 px-[56px]">
          <div className="h-20 pt-2 flex-row gap-[9px] flex items-center justify-center py-0 my-0 px-0 ml-0 mr-[48px]">
            {/* Logo */}
            <Link to="/" className="brightness-150">
              <img alt="ARTE DEPARTMENT" width={134} height={50} className="h-[2.95rem] w-auto opacity-85 object-fill" src="/lovable-uploads/16ac1878-780e-4f82-86dc-de64118044e8.jpg" />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-10 text-secondary-foreground" ref={dropdownRef}>
              {navItems.map((item) =>
                item.children ? (
                  <div key={item.label} className="relative">
                    <button
                      onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                      className={`nav-link-slot text-label flex items-center gap-1.5 ${isActive(item) ? "opacity-100" : "opacity-50"}`}
                    >
                      <SlotMachineText text={item.label} />
                      <Plus size={12} className={`transition-transform duration-300 ${openDropdown === item.label ? "rotate-45" : ""}`} />
                    </button>
                    {openDropdown === item.label && (
                      <div className="absolute top-full left-0 mt-2 bg-background/95 backdrop-blur-md border border-border/30 rounded-md py-2 min-w-[180px] shadow-lg">
                        <Link
                          to={item.href}
                          onClick={(e) => handleNavClick(e, item)}
                          className="block px-4 py-2 text-label text-sm opacity-80 hover:opacity-100 hover:bg-accent/20 transition-all duration-300 border-b border-border/20"
                        >
                          <SlotMachineText text={item.label} />
                        </Link>
                        {item.children.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.href}
                            onClick={(e) => handleNavClick(e, sub)}
                            className="block px-4 py-2 text-label text-sm opacity-60 hover:opacity-100 hover:bg-accent/20 transition-all duration-300"
                          >
                            <SlotMachineText text={sub.label} />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`nav-link-slot text-label ${isActive(item) ? "opacity-100" : "opacity-50"}`}
                  >
                    <SlotMachineText text={item.label} />
                  </Link>
                )
              )}
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 -mr-2 hover:opacity-60 transition-opacity duration-300" aria-label="Toggle menu">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-40 bg-background transition-opacity duration-500 ease-smooth md:hidden ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="flex flex-col items-center justify-center h-full gap-6 overflow-auto py-20">
          {navItems.map((item, index) =>
            item.children ? (
              <div key={item.label} className="flex flex-col items-center">
                <button
                  onClick={() => setOpenMobileGroup(openMobileGroup === item.label ? null : item.label)}
                  className={`nav-link-slot text-headline flex items-center gap-2 transition-all duration-500 ease-smooth ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <SlotMachineText text={item.label} />
                  <Plus size={16} className={`transition-transform duration-300 ${openMobileGroup === item.label ? "rotate-45" : ""}`} />
                </button>
                {openMobileGroup === item.label && (
                  <div className="flex flex-col items-center gap-4 mt-4 pl-6">
                    <Link
                      to={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      className="nav-link-slot text-lg opacity-80 hover:opacity-100 transition-all duration-300"
                    >
                      <SlotMachineText text={item.label} />
                    </Link>
                    {item.children.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.href}
                        onClick={(e) => handleNavClick(e, sub)}
                        className="nav-link-slot text-lg opacity-60 hover:opacity-100 transition-all duration-300"
                      >
                        <SlotMachineText text={sub.label} />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`nav-link-slot text-headline transition-all duration-500 ease-smooth ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <SlotMachineText text={item.label} />
              </Link>
            )
          )}
        </div>
      </div>
    </>
  );
};

export default Navigation;
