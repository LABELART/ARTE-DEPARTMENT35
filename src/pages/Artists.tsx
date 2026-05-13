import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import BackButton from "@/components/BackButton";
import PageHeader from "@/components/PageHeader";
import SectionBackground from "@/components/SectionBackground";
import { useState } from "react";
import { X } from "lucide-react";
import bgGreenWave from "@/assets/bg-green-wave.jpg";
import bgGreenCyber from "@/assets/bg-green-cyber.jpg";

// Artist images
import kraftCloudBW from "@/assets/artist-kraft-cloud-bw.png";
import kraftCloudColor from "@/assets/artist-kraft-cloud-color.png";
import childAtKlubBW from "@/assets/artist-child-at-klub-bw.jpg";
import childAtKlubColor from "@/assets/artist-child-at-klub-color.jpg";
import slimCatBW from "@/assets/artist-slim-cat-bw.jpg";
import slimCatColor from "@/assets/artist-slim-cat-color.jpg";
import paperStreetImg from "@/assets/artist-paper-street-bw.png";
import synthSoulPopImg from "@/assets/artist-synth-soul-pop-bw.png";
import timeWarpXImg from "@/assets/artist-timewarpx-bw.png";

// Social icons
import iconBeatport from "@/assets/icon-beatport.png";
import iconSpotify from "@/assets/icon-spotify.png";
const artists = [{
  id: "kraft-cloud",
  name: "KRAFT CLOUD",
  imageBW: kraftCloudBW,
  imageColor: kraftCloudColor,
  description: "Emerging from the experimental electronic scene of the United States, KRAFT CLOUD operates as a forward-thinking Tech House project focused on innovation, structure, and sonic depth.\n\nThe duo explores global influences and contemporary club aesthetics, crafting music that balances technical precision with emotional impact. Maintaining full anonymity, KRAFT CLOUD removes the artist from the spotlight, allowing the audience to engage solely with the experience.",
  links: {
    beatport: "https://www.beatport.com/pt/artist/kraft-cloud/1253425",
    spotify: "https://open.spotify.com/intl-pt/artist/0HPfjQYmUDRiyGun8HTQP5?si=MdECvOrfTkWfcbb4ggZx9A"
  }
}, {
  id: "child-at-klub",
  name: "CHILD AT KLUB",
  imageBW: childAtKlubBW,
  imageColor: childAtKlubColor,
  description: "CHILD AT KLUB is the latest musical project by DJ and producer Beher. Drawing from disco, soul funk, Dance Underground, and Progressive House, the project represents a new creative phase focused on innovation and emotional depth.\n\nWith a solid trajectory marked by multiple Beatport Top 100 releases across genres such as Deep House, Indie Dance/Nu-Disco, Brazilian Bass, and Tech House, Beher now introduces Subversive House — a sound that merges groove, texture, and hypnotic progression.\n\nCHILD AT KLUB transforms dance floors into immersive experiences, bridging past and future through rhythm, identity, and refined musical storytelling.",
  links: {
    beatport: "https://www.beatport.com/pt/artist/child-at-klub/1189302",
    spotify: "https://open.spotify.com/intl-pt/artist/2MH32qe8ggqb0ypUx5KU6E?si=gIwvBfioTTy6QtxHwNr-NA"
  }
}, {
  id: "slim-cat",
  name: "SLIM CAT",
  imageBW: slimCatBW,
  imageColor: slimCatColor,
  description: "Slim Cat was created with the purpose of merging the plastic precision of Techno with the lightness and groove of House music. Focused on Tech House, the project explores rhythmic contrast, texture, and minimal expression to deliver a distinctive sonic identity.\n\nAnonymity is a core element of Slim Cat's concept. By maintaining a strictly concealed identity across performances and digital platforms, the project cultivates mystery and shifts full attention to the music itself. This approach transforms each release into a conceptual experience driven purely by sound.",
  links: {
    beatport: "https://www.beatport.com/pt/artist/slim-cat/724599",
    spotify: "https://open.spotify.com/intl-pt/artist/0CWlDMWJxIEzBSdYPJL7Ug?si=i7i6it_eQuKalUi1OxLDhw"
  }
}];

// Sub-label artists (text only)
const subLabelArtists = [
{ name: "Paper Street", image: paperStreetImg },
{ name: "Synth Soul Pop", image: synthSoulPopImg },
{ name: "TimeWarpX", image: timeWarpXImg }];

const Artists = () => {
  const [selectedArtist, setSelectedArtist] = useState<typeof artists[0] | null>(null);
  const [hoveredArtist, setHoveredArtist] = useState<string | null>(null);
  return <Layout>
      <SEOHead title="Artists — ARTE DEPARTMENT" description="Meet the DJs and producers behind Arte Department. Kraft Cloud, Child At Klub, Slim Cat and more." path="/artists" image="https://artedepatmentlabel.lovable.app/og/og-artists.jpg" />
      {/* Full-page background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img src={bgGreenWave} alt="" className="w-full h-full object-cover brightness-[0.15] opacity-60" />
      </div>

      {/* Back Button */}
      <div className="fixed top-24 left-6 lg:left-12 z-40">
        <BackButton />
      </div>

      {/* Hero */}
      <PageHeader label={"DJS. \n\n\nRELATED TOPICS"} title="WEEKEND HEROES" className="px-[50px] py-[51px] pb-0 pt-[130px]" />
      
      <section className="relative px-6 overflow-hidden mt-0 pb-[13px] py-0 lg:px-[48px]">
        
        
        <div className="container mx-auto relative z-10 py-[12px]">
          <p className="text-body text-muted-foreground max-w-xl reveal-delayed-2 font-mono py-0">A space for heroes who save the night but can't save their own hearing. If you're a DJ, this is your exclusive weapon vault. If you're an enthusiast, welcome to the epicentre of our system.


        </p>
        </div>
      </section>

      {/* Main Artists Grid */}
      <section className="relative py-16 px-6 lg:px-12 border-t border-border overflow-hidden">
        
        
        <div className="container mx-auto relative z-10">
          <p className="text-label mb-8 font-light text-lg text-[#28dc2b]">ARTE DEPARTMENT // NO SLEEP UNIT</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {artists.map((artist) => <button key={artist.id} onClick={() => setSelectedArtist(artist)} onMouseEnter={() => setHoveredArtist(artist.id)} onMouseLeave={() => setHoveredArtist(null)} className="group text-left space-y-4">
                {/* Image Container with glow behind */}
                <div className="relative">
                  {/* Green glow BEHIND image on hover */}
                  <div className={`absolute -inset-2 bg-[#3ad945]/15 blur-xl transition-opacity duration-500 ${hoveredArtist === artist.id ? "opacity-100" : "opacity-0"}`} />
                  
                  <div className="aspect-square relative overflow-hidden bg-card">
                    {/* B&W Image (default) */}
                    <img src={artist.imageBW} alt={artist.name} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hoveredArtist === artist.id ? "opacity-0" : "opacity-100"}`} />
                    {/* Color Image (on hover) */}
                    <img src={artist.imageColor} alt={artist.name} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hoveredArtist === artist.id ? "opacity-100" : "opacity-0"}`} />
                  </div>
                </div>
                {/* Name below image - same typography as Releases */}
                <h3 className="text-title font-mono group-hover:opacity-70 transition-opacity duration-300">{artist.name}</h3>
              </button>)}
          </div>
        </div>
      </section>

      {/* Sub-Label Section */}
      <section className="relative px-6 border-t border-border overflow-hidden lg:px-[240px] py-[46px] pb-[30px] pt-[21px]">
        <div className="absolute inset-0 z-0">
          <img src={bgGreenCyber} alt="" className="w-full h-full object-cover brightness-[0.12] opacity-50" />
        </div>
        
        
        <div className="container relative z-10 px-0 mx-0 pr-0 mr-0 ml-0">
          <div className="max-w-2xl my-0">
            <p className="text-label bg-black text-[#3fde47] mb-[14px] ml-0 text-left text-4xl">INPUT LABEL

          </p>
            <h2 className="text-headline mb-8 font-sans text-neutral-200 text-xs text-left font-medium">INPUT LAB A CURATED GATEWAY FOR PROMISING ARTISTS, COMMISSIONED RELEASES AND EXPERIMENTAL WORKS</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {subLabelArtists.map((artist) => <div key={artist.name} className="space-y-4">
                  <div className="aspect-square overflow-hidden bg-card">
                    <img src={artist.image} alt={artist.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-title font-mono">{artist.name}</h3>
                </div>)}
            </div>
          </div>
        </div>
      </section>

      {/* Artist Detail Modal */}
      {selectedArtist && <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm animate-fade-in" onClick={() => setSelectedArtist(null)}>
          <div className="absolute inset-4 md:inset-8 lg:inset-16 bg-card border border-border overflow-auto shadow-[0_0_60px_-10px_hsl(var(--signal)/0.4)]" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelectedArtist(null)} className="absolute top-4 right-4 p-2 hover:opacity-60 transition-opacity duration-300 z-10" aria-label="Close">
              <X size={20} />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
              {/* Image with green glow behind */}
              <div className="relative">
                <div className="absolute -inset-2 bg-[#3ad945]/15 blur-xl" />
                <div className="aspect-square lg:aspect-auto lg:h-full relative">
                  <img src={selectedArtist.imageColor} alt={selectedArtist.name} className="w-full h-full object-cover" />
                </div>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h2 className="text-headline mb-6">{selectedArtist.name}</h2>
                
                {/* Description */}
                <div className="mb-8">
                  <p className="text-body text-muted-foreground whitespace-pre-line leading-relaxed">
                    {selectedArtist.description}
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <p className="text-label text-muted-foreground mb-4">Listen</p>
                    <div className="flex gap-6">
                      <a href={selectedArtist.links.spotify} target="_blank" rel="noopener noreferrer" className="icon-premium">
                        <img src={iconSpotify} alt="Spotify" className="w-16 h-16" />
                      </a>
                      <a href={selectedArtist.links.beatport} target="_blank" rel="noopener noreferrer" className="icon-premium">
                        <img src={iconBeatport} alt="Beatport" className="w-16 h-16" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>}
    </Layout>;};export default Artists;