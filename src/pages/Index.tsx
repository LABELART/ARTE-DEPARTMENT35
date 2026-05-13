import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import SocialIcons from "@/components/SocialIcons";
import SectionBackground from "@/components/SectionBackground";
import SectionBlurWrapper from "@/components/SectionBlurWrapper";
import UnitsSection from "@/components/UnitsSection";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroLogo from "@/assets/hero-logo.png";
import bgGreenCyber from "@/assets/bg-green-cyber.jpg";
const metrics = [{
  value: "12.6M",
  label: "Organic Streams"
}, {
  value: "600K",
  label: "Video Views"
}, {
  value: "170",
  label: "Countries"
}, {
  value: "50+",
  label: "Radio Rotation"
}];
const Index = () => {
  return <Layout showFooter={false}>
      <SEOHead title="ARTE DEPARTMENT - Creative Label & Design System" description="A modular creative system focused on electronic music, visual identity, and artistic development." path="/" image="https://artedepatmentlabel.lovable.app/og/og-home.jpg" />
      {/* Hero Section - Full Screen */}
      <section id="hero" className="relative min-h-screen flex-col px-6 lg:px-12 pt-32 flex items-start justify-start overflow-hidden scroll-mt-20">
        <div className="container mx-auto relative z-10 mb-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-[38px]">
            <div className="space-y-6">
              <div className="relative inline-block">
                <img src={heroLogo} alt="ART DEPARTMENT" className="relative w-full max-w-[700px] h-auto reveal drop-shadow-[0_0_40px_rgba(255,255,255,0.15)] object-contain" />
              </div>
              <p className="text-body reveal-delayed font-sans text-base font-normal text-neutral-50 max-w-xl">
                Creative infrastructure Architecture for a Subversive Era.
                Driven by technical rigor and visceral execution.
                Bridging the gap between underground identity and global organic reach.
              </p>
              <p className="text-body reveal-delayed-2 font-sans text-lg font-semibold bg-primary-foreground text-neutral-200 px-6 py-4 max-w-xl">
                Operating at the intersection of artistic direction sound curation and long-term project development
              </p>
            </div>
            <div className="relative w-full reveal-delayed">
              <div className="relative aspect-video w-full overflow-hidden border border-border/40 shadow-[0_0_60px_-10px_hsl(var(--signal)/0.4)]">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/8sNb0KV_R3Y?autoplay=1&mute=1&loop=1&playlist=8sNb0KV_R3Y&controls=0&modestbranding=1&playsinline=1&rel=0"
                  title="ARTE DEPARTMENT broadcast"
                  frameBorder={0}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
          <div className="h-px bg-border line-reveal mt-12" />

          {/* Performance Snapshot */}
          <div className="mt-16">
            <p className="text-label text-muted-foreground mb-8 reveal text-lg">Performance Snapshot</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {metrics.map((metric, index) => <div key={metric.label} className="reveal" style={{ animationDelay: `${0.3 + index * 0.1}s` }}>
                  <p className="text-3xl md:text-4xl font-light mb-1 text-[#3ad945]">
                    {metric.value}
                  </p>
                  <p className="text-caption text-sm font-medium">{metric.label}</p>
                </div>)}
            </div>
          </div>

          {/* Entry Points */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {[{
            label: "System",
            href: "/system",
            description: "Our methodology"
          }, {
            label: "Units",
            href: "/units",
            description: "Creative modules"
          }, {
            label: "Artists",
            href: "/artists",
            description: "Roster"
          }].map((item, index) => <Link key={item.label} to={item.href} className="group border border-border/30 p-6 hover:bg-card/80 backdrop-blur-sm transition-colors duration-500 ease-smooth reveal" style={{
            animationDelay: `${0.6 + index * 0.1}s`
          }}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-label text-neutral-50 text-lg">{item.label}</span>
                  <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </div>
                <p className="text-caption text-base">{item.description}</p>
              </Link>)}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 reveal-delayed-2 z-10">
          <div className="flex flex-col items-center gap-2">
            <span className="text-caption">Scroll</span>
            <div className="w-px h-8 bg-border" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <SectionBlurWrapper id="about" className="relative px-6 border-t border-border/20 overflow-hidden scroll-mt-20 bg-[#3ad93f] lg:px-0 py-[9px] my-[31px]">
        
        
        <div className="container mx-auto relative z-10 py-0 my-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 border-none rounded-none shadow-none opacity-100 py-[12px]">
            <div className="space-y-6 px-[13px] font-mono text-xs">
              <p className="text-label mb-[35px] py-0 my-[29px] bg-[#030202] text-neutral-50 text-center font-mono text-2xl">About</p>
              <h2 className="text-headline text-center py-0 text-[#030203] my-0 font-normal text-xl">Art Department operates at the intersection of artistic direction, sound curation and long-term development.






            </h2>
            </div>
            <div className="space-y-6 lg:pt-12 py-0">
              <p className="text-body my-0 text-center text-xl text-[#050505] py-0">As a specialized creative powerhouse dedicated to the evolution of High-Density House music, we reject the 'copy-paste' culture of the modern industry. Our mission is to provide a structural framework for artists who prioritize technical identity and sonic density. We operate under a singular protocol: Complex in construction, visceral in execution. Every unit within our system functions with independent leadership, specialized roles, and absolute strategic responsibility.



            </p>
              <Link to="/credentials" className="inline-flex items-center gap-2 text-label group hover:text-signal transition-colors text-justify">
                <span className="bg-[#030303] mx-0 py-[6px] text-sm text-center px-[74px]">View Credentials</span>
                
              </Link>
            </div>
          </div>
        </div>
      </SectionBlurWrapper>

      {/* Creative Structure Section */}
      <SectionBlurWrapper id="structure" className="relative px-6 border-t border-border/20 overflow-hidden scroll-mt-20 bg-[#f4f5f4] lg:px-0 py-[16px]">
        
        
        <div className="container relative z-10 text-primary mt-0 mb-0 pl-[101px] pb-0 font-mono bg-[#f2f2f2] mx-0 px-0">
          <div className="max-w-3xl my-0 py-[41px] pt-0 pb-0 ml-[21px] mr-0 mx-0 text-left">
            <p className="text-label mb-4 border-0 text-base text-primary-foreground">Creative Structure</p>
            <h2 className="text-title mb-8 font-bold text-primary-foreground">Creative Units</h2>
            <p className="text-label border-0 mt-0 mb-0 mr-0 font-thin text-left ml-0 my-[50px] mx-[54px] bg-[#f2f2f2] text-sm px-0 py-0 pr-0 pb-0 pl-0 pt-0 text-primary-foreground">CORE·PULSE·CELL·LAB·VECTOR· SIGNAL

          </p>
            <p className="text-body mb-8 text-primary-foreground font-normal text-lg text-center mx-0 my-[33px]">
              Each unit operates independently, with defined leadership, specialized 
              roles and clear strategic responsibilities.
            </p>
            <Link to="/units" className="inline-flex items-center gap-2 text-label group hover:text-signal transition-colors text-lg bg-primary-foreground px-[20px]">
              <span className="px-0">Explore the Units</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </SectionBlurWrapper>

      {/* Units Section with horizontal swipe navigation */}
      <UnitsSection className="bg-primary-foreground" />

      {/* Entry Platform Section */}
      <SectionBlurWrapper id="entry" className="relative lg:px-12 border-t overflow-hidden scroll-mt-20 border-secondary bg-neutral-100 px-0 py-[21px]">
        
        
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-6 my-0 mx-0 py-0 pr-[127px] text-left px-0">
              <p className="text-label bg-[#020302] text-neutral-100 px-[14px] pr-0 pl-0 mx-0 text-center font-extralight text-base">​WORSHIP RECORDS </p>
              <h2 className="text-title text-[#030303] mx-0 font-mono font-medium my-0 pr-0 text-xl text-left px-[13px]">
                A curated gateway for promising artists, commissioned releases 
                and experimental works.
              </h2>
            </div>
            <div className="space-y-6 lg:pt-8 bg-neutral-800/0 py-0">
              <p className="text-body text-xl text-primary-foreground bg-neutral-100">
                Focused on development, testing and strategic positioning — not dilution.
              </p>
              <Link to="/entry-platform" className="inline-flex items-center gap-2 text-label group hover:text-signal transition-colors bg-primary-foreground px-[19px]">
                <span className="text-base">Learn More</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </SectionBlurWrapper>

      {/* CTAs Section */}
      <SectionBlurWrapper className="relative py-24 px-6 lg:px-12 border-t border-border/20 overflow-hidden">
        
        
        <div className="container mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            <Link to="/units" className="group border border-border/30 px-8 py-4 hover:bg-card/80 backdrop-blur-sm transition-colors duration-500 flex items-center gap-4">
              <span className="text-label text-sm">Explore the Units</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link to="/credentials" className="group border border-border/30 px-8 py-4 hover:bg-card/80 backdrop-blur-sm transition-colors duration-500 flex items-center gap-4">
              <span className="text-label text-sm">View Credentials</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </SectionBlurWrapper>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6 lg:px-12 relative z-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={bgGreenCyber} alt="" className="w-full h-full object-cover brightness-[0.12] opacity-50" />
        </div>
        <div className="container mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <p className="text-label tracking-widest font-light text-sm">Headquarters: Brazil / Global Reach.</p>
            <SocialIcons size="md" className="mb-0 px-0 my-[23px] py-[63px] mx-[6px] mr-0 pr-px pt-[75px]" />
            <p className="text-caption font-light text-sm">© 2025 Art Department</p>
          </div>
        </div>
      </footer>
    </Layout>;};export default Index;