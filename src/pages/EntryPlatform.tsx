import Layout from "@/components/Layout";
import SectionBackground from "@/components/SectionBackground";
import BackButton from "@/components/BackButton";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const purposes = [
  "Develop emerging artists",
  "Host commissioned and experimental projects",
  "Test non-conventional formats",
  "Prepare artists for structured progression",
];

const EntryPlatform = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center px-6 lg:px-12 pt-32 overflow-hidden">
        
        
        <div className="container mx-auto relative z-10">
          <BackButton />
          
          <div className="max-w-4xl mt-8">
            <p className="text-label text-muted-foreground mb-4 reveal">Sub-Label</p>
            <h1 className="text-headline mb-8 reveal">Entry Platform</h1>
            <p className="text-body text-muted-foreground max-w-2xl reveal-delayed">
              The sub-label functions as a strategic entry layer within Art Department.
            </p>
          </div>
        </div>
      </section>

      {/* Purpose Section */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-border/20 overflow-hidden">
        
        
        <div className="container mx-auto relative z-10">
          <p className="text-label text-muted-foreground mb-12">It exists to</p>
          
          <div className="space-y-6 max-w-2xl">
            {purposes.map((purpose, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 reveal"
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                <span className="text-signal text-label mt-1">0{index + 1}</span>
                <p className="text-title font-light">{purpose}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-border/20 overflow-hidden">
        
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-2xl space-y-8">
            <div className="reveal">
              <p className="text-title font-light mb-4">
                This platform is not secondary.
              </p>
              <p className="text-body text-muted-foreground">
                It is selective, curated and purpose-driven.
              </p>
            </div>
            
            <div className="h-px bg-border/30" />
            
            <p className="text-body text-muted-foreground reveal-delayed">
              Projects may evolve into the main label or remain independent 
              within this structure.
            </p>
            
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-2 text-label group hover:text-signal transition-colors reveal-delayed-2"
            >
              <span>Submit a Project</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EntryPlatform;