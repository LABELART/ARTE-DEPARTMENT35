import { Link } from "react-router-dom";
import SectionBackground from "@/components/SectionBackground";
const units = [{
  id: "core",
  name: "CORE"
}, {
  id: "pulse",
  name: "PULSE"
}, {
  id: "cell",
  name: "CELL"
}, {
  id: "lab",
  name: "LAB"
}, {
  id: "vector",
  name: "VECTOR"
}, {
  id: "signal",
  name: "SIGNAL"
}];
const UnitsSection = ({ className }: { className?: string }) => {
  return <section id="units" className={`relative py-32 px-6 lg:px-12 border-t border-border overflow-hidden scroll-mt-20 ${className || ''}`}>
      
      
      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-headline font-mono mb-2 text-neutral-50">Creative Units</h2>
          <p className="text-body text-[#3bd83e]">CORE · PULSE · CELL · LAB · VECTOR · SIGNAL</p>
        </div>

        {/* Unit Cards - Primary Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {units.map((unit) => <Link key={unit.id} to={`/units/${unit.id}`} className="border border-border p-6 text-center hover:bg-card/50 hover:border-muted-foreground/30 backdrop-blur-sm transition-all duration-300 group">
              <span className="text-label group-hover:text-foreground transition-colors text-xl">{unit.name}</span>
            </Link>)}
        </div>
      </div>
    </section>;
};
export default UnitsSection;