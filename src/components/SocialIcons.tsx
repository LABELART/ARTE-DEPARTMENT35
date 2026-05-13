import iconBeatport from "@/assets/icon-beatport.png";
import iconSpotify from "@/assets/icon-spotify.png";
import iconInstagram from "@/assets/icon-instagram.png";
import iconSoundcloud from "@/assets/icon-soundcloud.png";

interface SocialIconsProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const socialLinks = [
  {
    name: "SoundCloud",
    href: "https://soundcloud.com/artedepartment",
    icon: iconSoundcloud,
  },
  {
    name: "Beatport",
    href: "https://www.beatport.com/pt/label/arte-department/122854",
    icon: iconBeatport,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/artedepartment/",
    icon: iconInstagram,
  },
  {
    name: "Spotify",
    href: "https://open.spotify.com/intl-pt/track/03CKCSLeG2lLhFlj0CMrvA?si=2558dbf9568b400b",
    icon: iconSpotify,
  },
];

const sizeClasses = {
  sm: "w-12 h-12",
  md: "w-16 h-16",
  lg: "w-20 h-20",
};

const SocialIcons = ({ size = "md", className = "" }: SocialIconsProps) => {
  return (
    <div className={`flex items-center gap-6 ${className}`}>
      {socialLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="icon-premium"
          aria-label={link.name}
        >
          <img
            src={link.icon}
            alt={link.name}
            width={size === "sm" ? 48 : size === "lg" ? 80 : 64}
            height={size === "sm" ? 48 : size === "lg" ? 80 : 64}
            loading="lazy"
            className={sizeClasses[size]}
          />
        </a>
      ))}
    </div>
  );
};

export default SocialIcons;
