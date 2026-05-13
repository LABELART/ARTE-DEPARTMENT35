import { useEffect } from "react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import workshipLogo from "@/assets/workship-logo.png";
import workshipBg from "@/assets/workship-bg-new.jpg";
const WorkshipRecords = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return <Layout>
      <SEOHead title="Input Label — ARTE DEPARTMENT" description="Selective entry platform for emerging and non-conventional electronic music projects." path="/workship-records" image="https://artedepatmentlabel.lovable.app/og/og-workship.jpg" />
      <div className="min-h-screen bg-background relative">
        {/* Background - Green matte image */}
        <div className="fixed inset-0 z-0" style={{
        backgroundImage: `url(${workshipBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        opacity: 0.15
      }} />
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10 pt-32">
          {/* Main Content */}
          <div className="max-w-3xl mx-auto text-center">
            {/* Frame Title */}
            <div className="mb-16">
              <p className="text-label text-muted-foreground mb-4 tracking-widest">FRAME</p>
            <div className="relative inline-block mx-auto">
                <img src={workshipLogo} alt="Workship Records" className="relative h-72 w-auto mb-8 animate-float drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]" />
              </div>
            </div>

            {/* Institutional Text */}
            <div className="space-y-12 mb-24">
              <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-8 transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)]">
                <p className="text-title text-muted-foreground leading-relaxed">
                  Selective entry platform for emerging and non-conventional projects.
                </p>
              </div>

              <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-8 transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)]">
                <div className="border-l border-signal/50 pl-6 text-left">
                  <p className="text-body text-muted-foreground/80 leading-relaxed">
                    A curated framework operating within Arte Department's creative infrastructure. 
                    Focused on development, experimentation, and strategic positioning of projects 
                    that require a distinct approach before integration into the main catalog.
                  </p>
                </div>
              </div>
            </div>

            {/* Structure */}
            <div className="space-y-8 mb-24">
              <h2 className="text-label text-muted-foreground tracking-widest">STRUCTURE</h2>
              
              <div className="grid gap-6">
                <div className="bg-background/60 backdrop-blur-sm border-border/20 rounded-sm p-6 transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)] border-2">
                  <p className="text-body text-muted-foreground/80">
                    Development of emerging artists with long-term potential
                  </p>
                </div>
                <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-6 transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)]">
                  <p className="text-body text-muted-foreground/80">
                    Commissioned and experimental project hosting
                  </p>
                </div>
                <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-6 transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)]">
                  <p className="text-body text-muted-foreground/80">
                    Testing of non-conventional formats and approaches
                  </p>
                </div>
                <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-6 transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)]">
                  <p className="text-body text-muted-foreground/80">
                    Strategic preparation for structured progression
                  </p>
                </div>
              </div>
            </div>

            {/* Submission Process */}
            <div className="space-y-8 mb-24">
              <h2 className="text-label text-muted-foreground tracking-widest">SUBMISSION PROCESS</h2>
              
              <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-8 transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)]">
                <div className="space-y-6 text-left">
                  <div className="border-l-2 border-signal pl-6 py-2">
                    <p className="text-body text-foreground mb-2">01. Initial Contact</p>
                    <p className="text-caption text-muted-foreground/70">
                      Send your material to our designated submission channel. Include a brief artist statement, 
                      unreleased demos, and relevant links to previous work.
                    </p>
                  </div>
                  
                  <div className="border-l-2 border-muted-foreground/30 pl-6 py-2">
                    <p className="text-body text-foreground mb-2">02. Curatorial Review</p>
                    <p className="text-caption text-muted-foreground/70">
                      Our team evaluates submissions based on artistic vision, sonic identity, 
                      and alignment with the platform's aesthetic direction. Response time: 4-6 weeks.
                    </p>
                  </div>
                  
                  <div className="border-l-2 border-muted-foreground/30 pl-6 py-2">
                    <p className="text-body text-foreground mb-2">03. Development Phase</p>
                    <p className="text-caption text-muted-foreground/70">
                      Selected projects enter a collaborative development cycle. This includes 
                      production guidance, mastering coordination, and strategic positioning.
                    </p>
                  </div>
                  
                  <div className="border-l-2 border-muted-foreground/30 pl-6 py-2">
                    <p className="text-body text-foreground mb-2">04. Release Integration</p>
                    <p className="text-caption text-muted-foreground/70">
                      Finalized projects are scheduled within the Workship Records catalog 
                      with full distribution across all major platforms.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* What We Look For */}
            <div className="space-y-8 mb-24">
              <h2 className="text-label text-muted-foreground tracking-widest">WHAT WE LOOK FOR</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-6 transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)]">
                  <p className="text-body text-foreground mb-2">Sonic Identity</p>
                  <p className="text-caption text-muted-foreground/70">
                    A distinct sound that doesn't follow trends but creates its own path.
                  </p>
                </div>
                <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-6 transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)]">
                  <p className="text-body text-foreground mb-2">Long-term Vision</p>
                  <p className="text-caption text-muted-foreground/70">
                    Artists committed to building a cohesive body of work over time.
                  </p>
                </div>
                <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-6 transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)]">
                  <p className="text-body text-foreground mb-2">Production Quality</p>
                  <p className="text-caption text-muted-foreground/70">
                    Technical proficiency and attention to detail in sound design.
                  </p>
                </div>
                <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-6 transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)]">
                  <p className="text-body text-foreground mb-2">Artistic Integrity</p>
                  <p className="text-caption text-muted-foreground/70">
                    A genuine approach that prioritizes expression over commercial appeal.
                  </p>
                </div>
              </div>
            </div>

            {/* Submission Guidelines */}
            <div className="space-y-8 mb-24">
              <h2 className="text-label text-muted-foreground tracking-widest">SUBMISSION GUIDELINES</h2>
              
              <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-8 transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)]">
                <div className="space-y-4 text-left">
                  <div className="flex items-start gap-4">
                    <span className="text-signal text-caption">→</span>
                    <p className="text-caption text-muted-foreground/80">
                      Submit 2-4 unreleased tracks in WAV or high-quality MP3 format
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-signal text-caption">→</span>
                    <p className="text-caption text-muted-foreground/80">
                      Include private SoundCloud or streaming links (no download-required files)
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-signal text-caption">→</span>
                    <p className="text-caption text-muted-foreground/80">
                      Provide a brief bio and artist statement (max 200 words)
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-signal text-caption">→</span>
                    <p className="text-caption text-muted-foreground/80">
                      Links to previous releases, mixes, or live performances
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-signal text-caption">→</span>
                    <p className="text-caption text-muted-foreground/80">
                      Social media and streaming platform profiles
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="text-center pt-8">
                <a className="inline-block border border-signal/50 bg-background/60 backdrop-blur-sm px-8 py-4 text-label tracking-widest hover:bg-signal hover:text-background hover:border-signal transition-all duration-500 hover:shadow-[0_0_30px_rgba(58,217,69,0.3)]" href="https://docs.google.com/forms/d/11dOSiOvgb21riao5opEtK-165QjkORF8pj3YPcdvK2k/prefill">
                  SUBMIT YOUR DEMO
                </a>
                <p className="text-caption text-muted-foreground/50 mt-4 text-base">
                  demosworkship.records@gmail.com
                </p>
              </div>
            </div>

            {/* Position Statement */}
            <div className="bg-background/60 backdrop-blur-sm border border-border/20 rounded-sm p-8 transition-all duration-700 hover:border-signal/50 hover:shadow-[0_0_20px_rgba(58,217,69,0.1)]">
              <p className="text-caption text-muted-foreground/60 max-w-xl mx-auto">
                This platform is not secondary. It is selective, curated, and purpose-driven. 
                Projects may evolve into the main catalog or remain independent within this framework.
              </p>
            </div>
          </div>

          {/* Bottom spacing */}
          <div className="h-32" />
        </div>

      </div>
    </Layout>;
};
export default WorkshipRecords;