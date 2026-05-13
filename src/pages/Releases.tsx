import { useState } from "react";
import { Download, Radio, Clock, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import BackButton from "@/components/BackButton";
import AccessRequestModal from "@/components/AccessRequestModal";
import { FeaturedFeed } from "@/components/Feeds/FeaturedFeed";
import NextPhaseSection from "@/components/releases/NextPhaseSection";
import TimelessFrequencySection from "@/components/releases/TimelessFrequencySection";
import iconSoundcloud from "@/assets/icon-soundcloud-releases.png";
import nextphase1 from "@/assets/nextphase-1.jpg";
import nextphase2 from "@/assets/nextphase-2.jpg";
import nextphase3 from "@/assets/nextphase-3.jpg";
import nextphase4 from "@/assets/nextphase-4.jpg";
import workship1 from "@/assets/workship-1.jpg";
import workship2 from "@/assets/workship-2.jpg";
import workship3 from "@/assets/workship-3.jpg";

const arteDeptReleases = [
  { id: "ad-1", title: "My Side", artist: "Kraft Cloud", cover: nextphase1, soundcloud: "https://soundcloud.com/artedepartment/kraft-cloud-my-side-original?si=5e91bf47170f4ae38a3d1a88d739cdc6&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing" },
  { id: "ad-2", title: "Your Love", artist: "Paper Street", cover: nextphase2, soundcloud: "https://soundcloud.com/artedepartment/paper-street-your-love?si=f1050fd5f4554ce481ddf5491a16b08b&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing" },
  { id: "ad-3", title: "When I Dip", artist: "Slim Cat", cover: nextphase3, soundcloud: "https://soundcloud.com/artedepartment/slim-cat-when-i-dip-original?si=e12026503bc5489d9b196488eaf73972&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing" },
  { id: "ad-4", title: "Free", artist: "Child.At.Klub", cover: nextphase4, soundcloud: "https://soundcloud.com/artedepartment/child-at-klub-free-original?si=50ee6bb84eec48a48febae7e6026434c&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing" },
];

const workshipReleases = [
  { id: "ws-1", title: "Rock Party", artist: "Paper Street", cover: workship1, soundcloud: "https://soundcloud.com/workshiprecords/paper-street-rock-party?in=artedepartment/sets/workship-records&si=634c449d7ac94e7dbda5fbaa3e4ff9e7&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing" },
  { id: "ws-2", title: "Cant.Get", artist: "Synth Soul Pop", cover: workship2, soundcloud: "https://soundcloud.com/workshiprecords/synth-soul-pop-cant-get?in=artedepartment/sets/workship-records&si=3c2341e80d114fedb916f9d163a4e67f&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing" },
  { id: "ws-3", title: "Fear Factor", artist: "TimewarpX", cover: workship3, soundcloud: "https://soundcloud.com/workshiprecords/timewarpx-fear-factor-original?in=artedepartment/sets/workship-records&si=6894feaf3c004bedbf3bb1714132619c&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing" },
];

const accessCycleConfig = {
  isSubmissionOpen: false,
  cards: [
    { id: "open-access", title: "OPEN ACCESS", subtitle: "Free Download", icon: Download, state: "upcoming" as const, loadingProgress: 70 },
    { id: "guest-signal", title: "GUEST SIGNAL", subtitle: "Artist Broadcast", icon: Radio, state: "upcoming" as const, loadingProgress: 30 },
    { id: "next-phase", title: "NEXT PHASE", subtitle: "Upcoming Release", icon: Clock, state: "closed" as const, loadingProgress: 0 },
  ],
};

const Releases = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState<typeof accessCycleConfig.cards[0] | null>(null);

  return (
    <Layout>
      <SEOHead title="Releases — ARTE DEPARTMENT" description="Explore our catalog of electronic music releases. Tech House, Deep House and more from Arte Department and Input Label." path="/releases" image="https://artedepatmentlabel.lovable.app/og/og-releases.jpg" />
      <div className="fixed top-24 left-6 lg:left-12 z-40">
        <BackButton className="my-0 mx-0" />
      </div>

      {/* TOPO — FEATURED RELEASE */}
      <section className="relative px-6 lg:px-12 pt-32 pb-12">
        <div className="container mx-auto relative z-10 flex items-start justify-between gap-8">
          <div className="flex-1">
            <p className="text-caption uppercase tracking-widest mb-2 text-lg text-[#41d841]">Featured Release</p>
            <h1 className="md:text-7xl font-bold tracking-tight mb-6 text-4xl">FEATURED RELEASE</h1>
            <p className="text-muted-foreground max-w-xl text-base font-medium mb-6">
              Exclusive on Beatport. Our latest signal — engineered for the floor, designed for the moment.
            </p>
            <a
              href="https://www.beatport.com/label/arte-department/119391"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] border border-[#41d841] text-[#41d841] px-6 py-3 hover:bg-[#41d841] hover:text-background transition-colors"
            >
              <span>Exclusive on Beatport</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="hidden md:block w-[280px] lg:w-[340px] flex-shrink-0 rounded-lg overflow-hidden">
            <video src="/videos/releases-header.mp4" autoPlay muted playsInline loop className="w-full h-auto object-cover rounded-lg" />
          </div>
        </div>
        <div className="container mx-auto mt-12">
          <FeaturedFeed />
        </div>
      </section>

      {/* MEIO — NEXT PHASE */}
      <NextPhaseSection />

      {/* ARTE DEPARTMENT */}
      <section className="relative px-6 border-t overflow-hidden lg:px-0 border-0 py-[28px] border-white">
        <div className="container mx-auto relative z-10 opacity-100 px-0 text-center">
          <h2 className="text-subhead mb-8 text-3xl mx-0 bg-[#030303] text-[#3ed83b] opacity-100">ARTE DEPARTMENT</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 my-[21px] mb-0 mr-0 mt-0 px-[13px] py-[16px] pr-0 pb-0 pl-0">
            {arteDeptReleases.map((release, index) => (
              <div key={release.id} className="group reveal" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="relative mb-4">
                  <div className="aspect-square overflow-hidden bg-card relative">
                    <img src={release.cover} alt={release.title} className="w-full h-full transition-transform duration-700 ease-smooth group-hover:scale-105 opacity-100 object-contain" />
                  </div>
                </div>
                <div className="space-y-1 mb-3 text-center">
                  <h3 className="text-label text-base">{release.title}</h3>
                  <p className="text-caption opacity-70 text-xl">{release.artist}</p>
                </div>
                <div className="flex justify-center">
                  <a href={release.soundcloud} target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition-opacity">
                    <img src={iconSoundcloud} alt="SoundCloud" className="w-10 h-10" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKSHIP RECORDS */}
      <section className="relative px-6 overflow-hidden lg:px-0 border-0 py-[28px]">
        <div className="container mx-auto relative z-10">
          <h2 className="text-subhead mb-8 mx-0 text-[#39db39] font-mono opacity-100 text-2xl text-center">WORKSHIP RECORDS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
            {workshipReleases.map((release, index) => (
              <div key={release.id} className="group reveal" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="relative mb-4">
                  <div className="absolute -inset-2 bg-[#3ad945]/15 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="aspect-square overflow-hidden bg-card relative">
                    <img src={release.cover} alt={release.title} className="w-full h-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105 opacity-100" />
                  </div>
                </div>
                <div className="space-y-1 mb-3 text-center">
                  <h3 className="text-label text-base">{release.title}</h3>
                  <p className="text-caption opacity-70 text-sm">{release.artist}</p>
                </div>
                <div className="flex justify-center">
                  <a href={release.soundcloud} target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition-opacity">
                    <img src={iconSoundcloud} alt="SoundCloud" className="w-10 h-10" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RODAPÉ — TIMELESS FREQUENCY */}
      <TimelessFrequencySection />

      <AccessRequestModal isOpen={modalOpen} onClose={() => setModalOpen(false)} cardTitle={selectedCard?.title || ""} isSubmissionOpen={accessCycleConfig.isSubmissionOpen} />
    </Layout>
  );
};

export default Releases;
