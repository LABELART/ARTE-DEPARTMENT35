import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import BackButton from "@/components/BackButton";
import workshipLogo from "@/assets/hero-logo-workship.png";
import { SoundcloudEmbed } from "@/components/Feeds/SoundcloudEmbed";

import kraftCloudBW from "@/assets/artist-kraft-cloud-bw.png";
import kraftCloudColor from "@/assets/artist-kraft-cloud-color.png";
import childAtKlubBW from "@/assets/artist-child-at-klub-bw.jpg";
import childAtKlubColor from "@/assets/artist-child-at-klub-color.jpg";
import slimCatBW from "@/assets/artist-slim-cat-bw.jpg";
import slimCatColor from "@/assets/artist-slim-cat-color.jpg";
import paperStreetImg from "@/assets/artist-paper-street-bw.png";
import synthSoulPopImg from "@/assets/artist-synth-soul-pop-bw.png";
import timeWarpXImg from "@/assets/artist-timewarpx-bw.png";

import { useState } from "react";
import { X } from "lucide-react";
import iconBeatport from "@/assets/icon-beatport.png";
import iconSpotify from "@/assets/icon-spotify.png";

const fadeInLeft = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};
const fadeInRight = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const artists = [
  {
    id: "kraft-cloud",
    name: "KRAFT CLOUD",
    imageBW: kraftCloudBW,
    imageColor: kraftCloudColor,
    description: "Emerging from the experimental electronic scene of the United States, KRAFT CLOUD operates as a forward-thinking Tech House project focused on innovation, structure, and sonic depth.\n\nThe duo explores global influences and contemporary club aesthetics, crafting music that balances technical precision with emotional impact.",
    links: {
      beatport: "https://www.beatport.com/pt/artist/kraft-cloud/1253425",
      spotify: "https://open.spotify.com/intl-pt/artist/0HPfjQYmUDRiyGun8HTQP5",
    },
  },
  {
    id: "child-at-klub",
    name: "CHILD AT KLUB",
    imageBW: childAtKlubBW,
    imageColor: childAtKlubColor,
    description: "CHILD AT KLUB is the latest musical project by DJ and producer Beher. Drawing from disco, soul funk, Dance Underground, and Progressive House, the project represents a new creative phase focused on innovation and emotional depth.\n\nCHILD AT KLUB transforms dance floors into immersive experiences, bridging past and future through rhythm, identity, and refined musical storytelling.",
    links: {
      beatport: "https://www.beatport.com/pt/artist/child-at-klub/1189302",
      spotify: "https://open.spotify.com/intl-pt/artist/2MH32qe8ggqb0ypUx5KU6E",
    },
  },
  {
    id: "slim-cat",
    name: "SLIM CAT",
    imageBW: slimCatBW,
    imageColor: slimCatColor,
    description: "Slim Cat was created with the purpose of merging the plastic precision of Techno with the lightness and groove of House music. Focused on Tech House, the project explores rhythmic contrast, texture, and minimal expression.\n\nAnonymity is a core element of Slim Cat's concept, shifting full attention to the music itself.",
    links: {
      beatport: "https://www.beatport.com/pt/artist/slim-cat/724599",
      spotify: "https://open.spotify.com/intl-pt/artist/0CWlDMWJxIEzBSdYPJL7Ug",
    },
  },
];

const subLabelArtists = [
  { name: "Paper Street", image: paperStreetImg },
  { name: "Synth Soul Pop", image: synthSoulPopImg },
  { name: "TimeWarpX", image: timeWarpXImg },
];

const weeklyTimeline = [
  { week: "01", title: "THE ALERT", description: "O sinal visual do DJ da vez aparece no topo. A frequência começa a pulsar.", status: "ACTIVE" },
  { week: "02", title: "THE INFLUENCE", description: "O widget do Spotify carrega a playlist do convidado. O gosto se revela.", status: "INCOMING" },
  { week: "03", title: "THE INTERVIEW", description: "Entra o vídeo curto com a descrição poética. A história é contada.", status: "INCOMING" },
  { week: "04", title: "THE BROADCAST", description: "O player do YouTube/SoundCloud assume o destaque. O set é o legado.", status: "INCOMING" },
];

const NoSleep = () => {
  const [selectedArtist, setSelectedArtist] = useState<typeof artists[0] | null>(null);
  const [hoveredArtist, setHoveredArtist] = useState<string | null>(null);

  return (
    <Layout>
      <SEOHead
        title="No Sleep Unit — ARTE DEPARTMENT"
        description="Protocol No Sleep Unit. A frequência não conhece fuso horário. A unidade de elite para performance e suporte global."
        path="/no-sleep"
        image="https://artedepatmentlabel.lovable.app/og/og-artists.jpg"
      />

      <div className="fixed top-24 left-6 lg:left-12 z-40">
        <BackButton />
      </div>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 lg:px-12 overflow-hidden">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">Protocol</p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-mono mb-8">NO SLEEP UNIT</h1>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">
              "A frequência não conhece fuso horário. O Protocol No Sleep Unit é a nossa célula de operações globais, onde o Weekend Heroes ganha vida. Em um mundo que nunca desliga, nós somos o sinal que atravessa a madrugada — conectando produtores, DJs e ouvintes em um ciclo contínuo de 128 BPM. Se há som, não há sono. O protocolo está ativo."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Artist Broadcast — SoundCloud Podcast (NO SLEEP UNIT) */}
      <section className="py-12 px-6 lg:px-12 border-t border-border">
        <div className="container mx-auto max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4 text-center">
            Artist Broadcast
          </p>
          <SoundcloudEmbed
            src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/soundcloud%253Aplaylists%253A1855483494&color=%23ff5500&auto_play=true&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true"
            title="Arte Department — Protocol No Sleep Unit Podcast"
            visual={true}
            credits={{
              artistLabel: "Arte Department",
              artistUrl: "https://soundcloud.com/artedepartment",
              setLabel: "Weekend Heroes Broadcast — EP. New Movement Spring UP",
              setUrl: "https://soundcloud.com/artedepartment/sets/protocol-no-sleep-unit-podcast",
            }}
          />
        </div>
      </section>

      {/* Weekend Heroes Timeline */}
      <section className="py-16 px-6 lg:px-12 border-t border-border">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInLeft} className="mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Broadcast Cycle</p>
            <h2 className="text-3xl md:text-5xl font-mono">WEEKEND HEROES</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {weeklyTimeline.map((week, i) => (
              <motion.div key={week.week} className="relative border border-border p-6 hover:border-primary/50 transition-colors duration-500" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={i % 2 === 0 ? fadeInLeft : fadeInRight}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Week {week.week}</span>
                  <span className={`text-[10px] uppercase tracking-[0.2em] px-2 py-0.5 ${week.status === "ACTIVE" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                    {week.status}
                  </span>
                </div>
                <h3 className="text-lg font-mono mb-3">{week.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{week.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Unit Operators — Core */}
      <section className="relative py-16 px-6 lg:px-12 border-t border-border overflow-hidden">
        <div className="container mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInLeft} className="mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Unit Operators</p>
            <p className="text-label text-[#28dc2b] text-lg">ARTE DEPARTMENT // NO SLEEP UNIT</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {artists.map((artist) => (
              <motion.div key={artist.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                <button onClick={() => setSelectedArtist(artist)} onMouseEnter={() => setHoveredArtist(artist.id)} onMouseLeave={() => setHoveredArtist(null)} className="group text-left space-y-4 w-full">
                  <div className="relative">
                    <div className={`absolute -inset-2 bg-[#3ad945]/15 blur-xl transition-opacity duration-500 ${hoveredArtist === artist.id ? "opacity-100" : "opacity-0"}`} />
                    <div className="aspect-square relative overflow-hidden bg-card">
                      <img src={artist.imageBW} alt={artist.name} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hoveredArtist === artist.id ? "opacity-0" : "opacity-100"}`} />
                      <img src={artist.imageColor} alt={artist.name} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hoveredArtist === artist.id ? "opacity-100" : "opacity-0"}`} />
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground group-hover:opacity-70 transition-opacity">{artist.name}</h3>
                </button>
              </motion.div>
            ))}
          </div>

          {/* Workship / Input Lab */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInRight} className="mb-10">
            <div className="flex items-center gap-6 mb-4">
              <img src={workshipLogo} alt="Workship" className="h-36 md:h-48 object-contain" />
            </div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-2">Workship</p>
            <h2 className="text-2xl md:text-3xl font-bold uppercase mb-2">Input Lab</h2>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-10">
              A curated gateway for promising artists, commissioned releases and experimental works
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {subLabelArtists.map((op) => (
              <motion.div key={op.name} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden aspect-square mb-4 bg-card">
                    <img src={op.image} alt={op.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground">{op.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Artist Detail Modal */}
      {selectedArtist && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm animate-fade-in" onClick={() => setSelectedArtist(null)}>
          <div className="absolute inset-4 md:inset-8 lg:inset-16 bg-card border border-border overflow-auto shadow-[0_0_60px_-10px_hsl(var(--signal)/0.4)]" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelectedArtist(null)} className="absolute top-4 right-4 p-2 hover:opacity-60 transition-opacity duration-300 z-10" aria-label="Close">
              <X size={20} />
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
              <div className="relative">
                <div className="absolute -inset-2 bg-[#3ad945]/15 blur-xl" />
                <div className="aspect-square lg:aspect-auto lg:h-full relative">
                  <img src={selectedArtist.imageColor} alt={selectedArtist.name} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h2 className="text-3xl font-mono mb-6">{selectedArtist.name}</h2>
                <p className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed mb-8">{selectedArtist.description}</p>
                <div>
                  <p className="text-label text-muted-foreground mb-4">Listen</p>
                  <div className="flex gap-6">
                    <a href={selectedArtist.links.spotify} target="_blank" rel="noopener noreferrer">
                      <img src={iconSpotify} alt="Spotify" className="w-16 h-16" />
                    </a>
                    <a href={selectedArtist.links.beatport} target="_blank" rel="noopener noreferrer">
                      <img src={iconBeatport} alt="Beatport" className="w-16 h-16" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default NoSleep;
