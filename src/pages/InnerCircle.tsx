import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import BackButton from "@/components/BackButton";
import { supabase } from "@/integrations/supabase/client";
import bgGreenWave from "@/assets/bg-green-wave.jpg";
import { InstagramEmbedSocial } from "@/components/Feeds/InstagramEmbedSocial";
import { YoutubeImageboard } from "@/components/Feeds/YoutubeImageboard";
import { SoundcloudJuicer } from "@/components/Feeds/SoundcloudJuicer";

interface InnerMoment {
  id: string;
  country: string;
  first_name: string;
  message: string;
}
interface AccessCycle {
  id: string;
  title: string;
  artist_name: string | null;
  current_phase: "preview_signal" | "early_access" | "download_window" | "closed";
  start_date: string;
  end_date: string;
}

const videoCards = [
  {
    id: "30",
    videoSrc: "/videos/hero-accesscycle-30.mov",
    label: "PREVIEW SIGNAL",
    progress: "30%",
    link: "https://www.instagram.com/reel/DTY_JpKApp2/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    linkLabel: "Instagram",
  },
  {
    id: "70",
    videoSrc: "/videos/hero-accesscycle-70.mov",
    label: "EARLY ACCESS",
    progress: "70%",
    link: "https://soundcloud.com/artedepartment/polo-pan-dorothy-child-at-klub-remix-bootleg",
    linkLabel: "SoundCloud",
  },
  {
    id: "100",
    videoSrc: "/videos/hero-accesscycle-100.mov",
    label: "DOWNLOAD WINDOW",
    progress: "100%",
    link: null as string | null,
    linkLabel: "Download",
  },
];

const InnerCircle = () => {
  const [innerMoments, setInnerMoments] = useState<InnerMoment[]>([]);
  const [activeCycle, setActiveCycle] = useState<AccessCycle | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    supabase
      .from("inner_moments")
      .select("*")
      .eq("is_approved", true)
      .limit(4)
      .then(({ data }) => data && setInnerMoments(data));

    supabase
      .from("access_cycles")
      .select("*")
      .eq("is_active", true)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setActiveCycle(data);
          const phaseProgress: Record<string, number> = {
            preview_signal: 30,
            early_access: 70,
            download_window: 100,
            closed: 0,
          };
          setLoadingProgress(phaseProgress[data.current_phase] || 0);
        }
      });
  }, []);

  return (
    <Layout>
      <SEOHead
        title="Interplay — ARTE DEPARTMENT"
        description="Inner Moments, Feed Network and Access Cycle from the Arte Department community."
        path="/inner-circle"
        image="https://artedepatmentlabel.lovable.app/og/og-inner-circle.jpg"
      />

      <div className="fixed inset-0 z-0 pointer-events-none">
        <img src={bgGreenWave} alt="" className="w-full h-full object-cover brightness-[0.15] opacity-60" />
      </div>

      <div className="fixed top-24 left-6 lg:left-12 z-40">
        <BackButton />
      </div>

      <div className="min-h-screen pt-32 bg-transparent relative z-10">
        {/* TOPO — INNER MOMENTS */}
        <section className="px-6 lg:px-12 py-16">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center mb-16 group">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">Fan Wall</p>
              <h1 className="text-headline font-light tracking-tight mb-6 text-[#39db41] text-4xl md:text-6xl">
                INNER MOMENTS
              </h1>
              <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-8 max-w-xl mx-auto">
                <p className="text-body text-secondary-foreground/60">Music doesn't live only in releases.</p>
                <p className="text-body text-secondary-foreground/60 mt-4">Sometimes it lives in moments.</p>
              </div>
            </div>

            {innerMoments.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {innerMoments.map((moment, index) => (
                  <div
                    key={moment.id}
                    className="p-8 border border-border/20 rounded-sm bg-background/60 backdrop-blur-sm animate-fade-in transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)]"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center gap-2 text-label text-muted-foreground mb-4">
                      <span>{moment.country}</span>
                      <span className="opacity-30">—</span>
                      <span>{moment.first_name}</span>
                    </div>
                    <p className="text-body text-secondary-foreground/80 italic leading-relaxed">
                      "{moment.message}"
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-label text-muted-foreground/50">No moments yet.</p>
            )}
          </div>
        </section>

        {/* MEIO — FEED NETWORK */}
        <section className="px-6 lg:px-12 pt-16 pb-8 border-t border-border/20">
          <div className="container mx-auto max-w-6xl text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">Connected with the Label</p>
            <h2 className="text-headline font-light tracking-tight text-[#39db41] text-3xl md:text-5xl">
              FEED NETWORK
            </h2>
          </div>
        </section>

        {/* INSTAGRAM */}
        <section className="px-6 lg:px-12 py-8">
          <div className="container mx-auto max-w-6xl">
            <h3 className="text-xl md:text-2xl font-mono mb-4 text-signal">INSTAGRAM</h3>
            <InstagramEmbedSocial />
          </div>
        </section>

        {/* YOUTUBE */}
        <section className="px-6 lg:px-12 py-8">
          <div className="container mx-auto max-w-6xl">
            <h3 className="text-xl md:text-2xl font-mono mb-4 text-signal">YOUTUBE</h3>
            <YoutubeImageboard />
          </div>
        </section>

        {/* SOUNDCLOUD */}
        <section className="px-6 lg:px-12 py-8 pb-16">
          <div className="container mx-auto max-w-6xl">
            <h3 className="text-xl md:text-2xl font-mono mb-4 text-signal">SOUNDCLOUD</h3>
            <SoundcloudJuicer />
          </div>
        </section>

        {/* RODAPÉ — ACCESS CYCLE */}
        <section className="px-6 lg:px-12 py-16 border-t border-border/20">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">Special Section</p>
              <h2 className="text-display tracking-tight mb-8 text-[#37d73f] font-medium text-4xl md:text-6xl">
                ACCESS CYCLE
              </h2>
              <div className="relative w-full max-w-md mx-auto h-[2px] bg-muted/30 mb-12">
                <div
                  className="absolute left-0 top-0 h-full bg-signal transition-all duration-1000 ease-smooth"
                  style={{ width: `${loadingProgress}%` }}
                />
              </div>
              <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-8 max-w-xl mx-auto">
                <p className="text-subheadline font-light text-secondary-foreground/80 mb-4">
                  DJ ACCESS — EARLY WINDOW
                </p>
                <p className="text-body text-secondary-foreground/60 mb-4">
                  DJs may receive access before public release.
                </p>
                <p className="text-body text-secondary-foreground/60 mb-4">
                  This window exists to let tracks live where they belong first: on the floor.
                </p>
                <p className="text-label text-muted-foreground/50 italic mt-6">
                  Note: This is not a submission channel.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-center items-start gap-12 md:gap-16 mb-16">
              {videoCards.map((card, index) => (
                <div
                  key={card.id}
                  style={{ animationDelay: `${index * 0.15}s` }}
                  className="group animate-fade-in flex flex-col items-center w-full md:w-auto"
                >
                  {card.link ? (
                    <a href={card.link} target="_blank" rel="noopener noreferrer" className="block">
                      <div className="relative w-[280px] aspect-square overflow-hidden rounded-sm border border-border/10 transition-all duration-500 hover:border-signal/50 hover:shadow-[0_0_30px_rgba(58,217,69,0.15)]">
                        <video autoPlay loop muted playsInline className="w-full h-full object-cover">
                          <source src={card.videoSrc} type="video/mp4" />
                          <source src={card.videoSrc} type="video/quicktime" />
                        </video>
                      </div>
                    </a>
                  ) : (
                    <div className="relative w-[280px] aspect-square overflow-hidden rounded-sm border border-border/20 opacity-60">
                      <video autoPlay loop muted playsInline className="w-full h-full object-cover">
                        <source src={card.videoSrc} type="video/mp4" />
                        <source src={card.videoSrc} type="video/quicktime" />
                      </video>
                    </div>
                  )}
                  <div className="mt-6 text-center">
                    <div className="text-signal text-label font-medium mb-1">{card.progress}</div>
                    <div className="text-label text-muted-foreground mb-2">{card.label}</div>
                    {card.link ? (
                      <a
                        href={card.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-body text-secondary-foreground hover:text-signal transition-colors duration-300"
                      >
                        {card.linkLabel} →
                      </a>
                    ) : (
                      <div className="text-body text-muted-foreground/50">Coming Soon</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {activeCycle && (
              <div className="max-w-2xl mx-auto text-center p-6 border border-border/30 rounded-sm bg-background/60 backdrop-blur-sm">
                <div className="text-label text-muted-foreground mb-2">Current Phase</div>
                <div className="text-headline font-light">
                  {activeCycle.current_phase === "preview_signal" && "PREVIEW SIGNAL"}
                  {activeCycle.current_phase === "early_access" && "EARLY ACCESS"}
                  {activeCycle.current_phase === "download_window" && "DOWNLOAD WINDOW"}
                  {activeCycle.current_phase === "closed" && "CYCLE CLOSED"}
                </div>
                {activeCycle.artist_name && (
                  <div className="text-body text-secondary-foreground/50 mt-2">
                    {activeCycle.title} — {activeCycle.artist_name}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default InnerCircle;
