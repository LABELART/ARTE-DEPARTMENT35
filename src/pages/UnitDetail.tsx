import { useParams, Navigate } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import BackButton from "@/components/BackButton";
import SectionBackground from "@/components/SectionBackground";
import { unitsData } from "@/data/unitsData";
const UnitDetail = () => {
  const {
    unitId
  } = useParams<{
    unitId: string;
  }>();
  const unit = unitId ? unitsData[unitId] : null;
  if (!unit) {
    return <Navigate to="/units" replace />;
  }

  // Split team: first 2 with photos (main roles), rest are additional
  const mainTeam = unit.team.filter(m => m.photo).slice(0, 2);
  const additionalTeam = unit.team.filter(m => !m.photo || !mainTeam.includes(m));
  return <Layout>
      <SEOHead
        title={`${unit.name} — Units — ARTE DEPARTMENT`}
        description={unit.subtitle}
        path={`/units/${unitId}`}
        image="https://artedepatmentlabel.lovable.app/og/og-units-system.jpg"
      />
      {/* Back Button */}
      <div className="fixed top-24 left-6 lg:left-12 z-40">
        <BackButton />
      </div>

      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 lg:px-12 overflow-hidden">
        
        <div className="container mx-auto relative z-10">
          <p className="text-label text-muted-foreground mb-6 reveal">Unit</p>
          <h1 className="text-display max-w-4xl reveal-delayed font-mono text-[#37d73a]">
            {unit.name}
          </h1>
          <p className="text-title text-muted-foreground mt-8 max-w-xl reveal-delayed-2">
            {unit.subtitle}
          </p>
        </div>
      </section>

      {/* Description */}
      <section className="relative py-16 px-6 lg:px-12 border-t border-border overflow-hidden">
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-2xl">
            <p className="text-body text-muted-foreground">
              {unit.description}
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-border overflow-hidden">
        
        <div className="container mx-auto relative z-10">
          <p className="text-label mb-16 text-primary text-sm">Team</p>

          {/* Main Team Members (with photos and descriptions) */}
          <div className="space-y-16 mb-16">
            {mainTeam.map((member, index) => <div key={member.name} className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                {/* Photo */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="relative group w-full max-w-[400px]">
                    {/* Green glow BEHIND image on hover */}
                    <div className="absolute -inset-3 bg-[#4ade80]/30 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="aspect-square overflow-hidden bg-card relative">
                      <img src={member.photo} alt={member.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                    </div>
                  </div>
                </div>
                
                {/* Details */}
                <div className={`flex flex-col justify-center ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-title mb-1">{member.name}</h3>
                      <p className="text-label text-[#3ad942]/[0.96]">{member.role}</p>
                    </div>
                    {member.description && <p className="text-body text-muted-foreground max-w-md leading-relaxed">
                        {member.description}
                      </p>}
                  </div>
                </div>
              </div>)}
          </div>

          {/* Additional Team Members (text only) */}
          {additionalTeam.length > 0 && <div className="border-t border-border pt-12">
              <p className="text-label text-muted-foreground mb-8">Additional Team</p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {additionalTeam.map(member => <div key={member.name} className="space-y-1">
                    <p className="text-body">{member.name}</p>
                    <p className="text-caption">{member.role}</p>
                  </div>)}
              </div>
            </div>}
        </div>
      </section>
    </Layout>;
};
export default UnitDetail;