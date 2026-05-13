import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import BackButton from "@/components/BackButton";
import PageHeader from "@/components/PageHeader";
import SectionBackground from "@/components/SectionBackground";

const System = () => {
  return (
    <Layout>
      <SEOHead title="System — ARTE DEPARTMENT" description="A creative system, not just a label. Explore the architecture behind Arte Department." path="/system" image="https://artedepatmentlabel.lovable.app/og/og-units-system.jpg" />
      {/* Back Button */}
      <div className="fixed top-24 left-6 lg:left-12 z-40">
        <BackButton />
      </div>

      {/* Hero */}
      <PageHeader label="About" title="A creative system, not just a label" />

      {/* Intro */}
      <section className="relative py-16 px-6 lg:px-12 border-t border-border overflow-hidden bg-neutral-200">
        
        
        <div className="container relative z-10 mx-0 my-0 px-0 text-center py-[28px] bg-neutral-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 py-0 my-0">
            <div className="text-left">
              <p className="text-label mb-4 text-lg my-0 text-center text-neutral-50 px-[18px] py-0 bg-primary-foreground">Philosophy</p>
            </div>
            <div className="space-y-6 my-0">
              <p className="text-title pr-0 text-center py-0 mx-[32px] mr-0 ml-0 px-[2px] bg-[#e6e5e5] text-[#030303] text-xl font-normal">
                Arte Department operates as a modular creative system — 
                a design laboratory where electronic music, visual identity, 
                and artistic development converge.
              </p>
              <p className="text-body text-center text-base font-normal text-primary-foreground">
                We don't follow the traditional label model. Instead, we've built 
                an interconnected system of specialized units, each with its own 
                focus and methodology, working together to push creative boundaries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-border overflow-hidden">
        
        
        <div className="container mx-auto relative z-10">
          <p className="text-label mb-16 text-[#3ed83b] text-center text-2xl">Methodology</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
            {
              number: "01",
              title: "Research",
              description: "Deep exploration of sonic landscapes and visual territories before any production begins."
            },
            {
              number: "02",
              title: "Development",
              description: "Collaborative refinement through our unit system, ensuring every detail serves the vision."
            },
            {
              number: "03",
              title: "Execution",
              description: "Precision delivery across all touchpoints — from sound design to visual presentation."
            }].
            map((item) =>
            <div key={item.number} className="space-y-4">
                <span className="text-caption text-lg text-neutral-950 font-sans font-medium bg-[#43d841] text-justify">{item.number}</span>
                <h3 className="text-title text-left">{item.title}</h3>
                <p className="text-body text-muted-foreground text-base">{item.description}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="relative px-6 lg:px-12 border-t overflow-hidden bg-[#45d643] py-[24px] border-secondary">
        
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-2xl">
            <p className="text-label mb-6 bg-primary-foreground text-center text-neutral-100 text-3xl">Vision</p>
            <blockquote className="text-headline text-center text-neutral-950 text-2xl font-normal">
              To create a scalable ecosystem where artistic integrity and systematic thinking coexist.
            
            </blockquote>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative px-6 lg:px-12 border-t border-border overflow-hidden border-none py-0 my-[37px] bg-primary">
        
        
        <div className="container mx-auto relative z-10">
          <p className="text-label mb-16 text-2xl font-sans border-2 border-none text-center text-neutral-100 py-0 my-[27px] bg-primary-foreground">Core Values</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
            { label: "Precision", description: "Every detail matters" },
            { label: "Innovation", description: "Pushing boundaries" },
            { label: "Integrity", description: "Authentic expression" },
            { label: "System", description: "Structured creativity" }].
            map((value) =>
            <div key={value.label} className="border-l border-border pl-4 py-2 text-primary-foreground bg-primary">
                <h4 className="text-label mb-2 text-sm">{value.label}</h4>
                <p className="text-caption text-base text-secondary">{value.description}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>);

};

export default System;