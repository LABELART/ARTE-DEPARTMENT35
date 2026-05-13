import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import SectionBackground from "@/components/SectionBackground";
import BackButton from "@/components/BackButton";
import CountUpMetric from "@/components/CountUpMetric";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const metrics = [
{ value: "12.6M", label: "Organic Audio Streams" },
{ value: "600K", label: "Video Views" },
{ value: "170", label: "Countries Reached" },
{ value: "50", label: "Radio Plays" },
{ value: "25", label: "Radio Stations" }];

const achievements = ["Beatport Top 30 & Top 100 releases", "Traxsource charted albums", "1001Tracklists international supports"];
const Credentials = () => {
  return <Layout>
      <SEOHead title="Credentials — ARTE DEPARTMENT" description="Performance metrics, international reach, chart presence and industry recognition." path="/credentials" image="https://artedepatmentlabel.lovable.app/og/og-credentials.jpg" />
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center px-6 lg:px-12 pt-32 overflow-hidden">
        
        
        <div className="container mx-auto relative z-10">
          <BackButton className="border-[#3ad945]" />
          
          <div className="max-w-4xl mt-8 font-mono text-4xl">
            <p className="text-label text-muted-foreground mb-4 reveal text-left">Credentials</p>
            <h1 className="text-headline mb-8 reveal text-[#3ad945] text-left">Credentials & Reach</h1>
            <p className="text-body text-muted-foreground max-w-2xl reveal-delayed text-slate-50 ml-[194px] text-center mx-0">
              International presence. Our ecosystem has surpassed 12,600,000 (Twelve Million) organic streams, proving that sophisticated sonic engineering translates into global massive engagement.
            </p>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-border/20 overflow-hidden">
        
        
        <div className="container mx-auto relative z-10">
          <p className="text-label text-muted-foreground mb-12">Key Metrics</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-16">
            {metrics.map((metric, index) =>
          <CountUpMetric
            key={metric.label}
            value={metric.value}
            label={metric.label}
            delay={0.1 * index} />

          )}
          </div>

          <div className="h-px bg-border/30 my-12" />

          <div className="space-y-4 px-[240px] pr-0 pl-0">
            {achievements.map((achievement, index) => <p key={index} className="text-body reveal mx-[117px] text-center bg-secondary-foreground text-[#050606]" style={{
            animationDelay: `${0.5 + 0.1 * index}s`
          }}>
                {achievement}
              </p>)}
          </div>
        </div>
      </section>

      {/* Global Reach — moved from Signal */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-border/20 overflow-hidden">
        <div className="container mx-auto relative z-10">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Global Reach</p>
          <h2 className="text-2xl md:text-4xl font-mono mb-4">INTERNATIONAL STATUS</h2>
          <p className="text-sm text-muted-foreground max-w-xl mb-12">
            Presença confirmada em 170 países. Frequência ativa em rádios FM globais, blogs especializados e parcerias estratégicas.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { stat: "170+", label: "Countries" },
              { stat: "18.3M+", label: "Total Streams" },
              { stat: "194K", label: "Last 7 Days" },
              { stat: "50+", label: "Radio Stations" },
            ].map((item) => (
              <div key={item.label} className="border border-border p-6 text-center hover:border-primary/50 transition-colors">
                <div className="text-3xl md:text-4xl font-mono text-primary font-bold mb-2">{item.stat}</div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Note Section */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-border/20 overflow-hidden">
        
        
        <div className="container mx-auto relative z-10 bg-[#3ad945] text-primary-foreground">
          <div className="max-w-2xl py-0 my-0">
            <p className="text-body mb-8 reveal text-[#030302] font-bold text-4xl">
              All metrics represent organic performance, independent releases 
              and non-paid distribution strategies.
            </p>
            <p className="text-body reveal-delayed text-left font-normal text-2xl text-[#030303]">
              Detailed platform-specific data is available upon request.
            </p>
            
            <Link to="/contact" className="inline-flex items-center gap-2 text-label mt-8 group hover:text-signal transition-colors reveal-delayed-2">
              <span className="text-left text-3xl">Get in Touch</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>;
};
export default Credentials;