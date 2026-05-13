import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import SectionBackground from "@/components/SectionBackground";
import BackButton from "@/components/BackButton";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const includedInfo = [
  "Aggregate performance metrics",
  "International reach indicators",
  "Chart presence and industry recognition",
  "Structural overview of creative units",
  "Development philosophy and positioning logic",
];

const MediaKit = () => {
  return (
    <Layout>
      <SEOHead title="Media Kit — ARTE DEPARTMENT" description="Official media kit with performance metrics, creative units overview and positioning logic." path="/media-kit" image="https://artedepatmentlabel.lovable.app/og/og-media-kit.jpg" />
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center px-6 lg:px-12 pt-32 overflow-hidden">
        
        
        <div className="container mx-auto relative z-10">
          <BackButton />
          
          <div className="max-w-4xl mt-8">
            <p className="text-label text-muted-foreground mb-4 reveal">Documentation</p>
            <h1 className="text-headline mb-8 reveal">Media Kit</h1>
            <p className="text-body text-muted-foreground max-w-2xl reveal-delayed">
              This media kit is designed for private evaluation, partnerships 
              and professional negotiations.
            </p>
            <p className="text-body text-muted-foreground max-w-2xl mt-4 reveal-delayed-2">
              It does not operate as promotional material.
            </p>
          </div>
        </div>
      </section>

      {/* Included Information Section */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-border/20 overflow-hidden">
        
        
        <div className="container mx-auto relative z-10">
          <p className="text-label text-muted-foreground mb-12">Included Information</p>
          
          <div className="space-y-6 max-w-2xl">
            {includedInfo.map((info, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 reveal"
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                <span className="w-1.5 h-1.5 bg-signal rounded-full mt-2.5 shrink-0" />
                <p className="text-body text-muted-foreground">{info}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Access Section */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-border/20 overflow-hidden">
        
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-2xl">
            <p className="text-body text-muted-foreground mb-8 reveal">
              Artist-level, platform-specific and release-specific data is shared 
              exclusively under direct contact.
            </p>
            
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-2 text-label group hover:text-signal transition-colors reveal-delayed"
            >
              <span>Request Access</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default MediaKit;