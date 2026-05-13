import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import BackButton from "@/components/BackButton";
import PageHeader from "@/components/PageHeader";
import SectionBackground from "@/components/SectionBackground";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
const units = [{
  id: "core",
  name: "CORE",
  description: "Central operations and strategic direction"
}, {
  id: "pulse",
  name: "PULSE",
  description: "Music production and sound design"
}, {
  id: "cell",
  name: "CELL",
  description: "Artist development and management"
}, {
  id: "lab",
  name: "LAB",
  description: "Experimental projects and R&D"
}, {
  id: "vector",
  name: "VECTOR",
  description: "Visual identity and design systems"
}, {
  id: "signal",
  name: "SIGNAL",
  description: "Communications and distribution"
}];
const Units = () => {
  return <Layout>
      <SEOHead title="Units & System — ARTE DEPARTMENT" description="Creative units structure: CORE, PULSE, CELL, LAB, VECTOR, SIGNAL." path="/units" image="https://artedepatmentlabel.lovable.app/og/og-units-system.jpg" />
      {/* Back Button */}
      <div className="fixed top-24 left-6 lg:left-12 z-40">
        <BackButton />
      </div>

      {/* Hero */}
      <PageHeader label="Structure" title="Modular creative units" />
      
      <section className="relative px-6 lg:px-12 pb-16 overflow-hidden border">
        
        <div className="container mx-auto relative z-10">
          <p className="text-body text-muted-foreground max-w-xl reveal-delayed-2 mx-0 my-[28px]">
            Six specialized departments working in concert, each with distinct 
            expertise contributing to a unified creative output.
          </p>
        </div>
      </section>

      {/* Units Grid */}
      <section className="relative py-16 px-6 lg:px-12 border-t border-border overflow-hidden">
        
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {units.map(unit => <Link key={unit.id} to={`/units/${unit.id}`} className="group bg-background p-8 text-left transition-colors duration-500 ease-smooth hover:bg-card">
                <div className="flex items-start justify-between">
                  <div className="space-y-4">
                    <h2 className="text-title font-mono">{unit.name}</h2>
                    <p className="text-caption">{unit.description}</p>
                  </div>
                  <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-1" />
                </div>
              </Link>)}
          </div>
        </div>
      </section>

      {/* System Overview */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-border overflow-hidden">
        
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-label text-muted-foreground mb-6">Integration</p>
              <h2 className="text-headline mb-6">
                Connected, not siloed
              </h2>
              <p className="text-body text-muted-foreground">
                Each unit operates independently while maintaining deep integration 
                with the broader system. Information flows freely, projects cross 
                boundaries, and collaboration is the default mode.
              </p>
            </div>
            
            {/* Visual diagram */}
            <div className="aspect-square border border-border p-8 flex items-center justify-center">
              <div className="relative w-full h-full">
                {/* Center */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border border-foreground flex items-center justify-center">
                  <span className="text-label">AD</span>
                </div>
                
                {/* Orbiting units */}
                {units.map((unit, index) => {
                const angle = (index * 60 - 90) * (Math.PI / 180);
                const radius = 40;
                const x = 50 + radius * Math.cos(angle);
                const y = 50 + radius * Math.sin(angle);
                return <Link key={unit.id} to={`/units/${unit.id}`} className="absolute w-12 h-12 border border-border flex items-center justify-center text-caption font-mono hover:border-foreground hover:bg-card transition-all duration-300" style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: "translate(-50%, -50%)"
                }}>
                      {unit.name.slice(0, 2)}
                    </Link>;
              })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>;
};
export default Units;