// Team member photos
import andersonBeher from "@/assets/team/anderson-beher.png";
import helenaDuarte from "@/assets/team/helena-duarte.png";
import jacksonWillians from "@/assets/team/jackson-willians.jpg";
import wagnerStelzner from "@/assets/team/wagner-stelzner.jpg";
import isabelaMoura from "@/assets/team/isabela-moura-2.png";
import anaCarolinaMartins from "@/assets/team/ana-carolina-martins-2.png";
import arturNeves from "@/assets/team/artur-neves-2.png";
import lucasBarreto from "@/assets/team/lucas-barreto-2.png";
import alanPrestes from "@/assets/team/alan-prestes.jpg";
import marinaAlbuquerque from "@/assets/team/marina-albuquerque.png";
import leonardoPacheco from "@/assets/team/leonardo-pacheco-2.png";
import carolinaFreitas from "@/assets/team/carolina-freitas-2.png";

export interface TeamMember {
  name: string;
  role: string;
  photo?: string;
  description?: string;
}

export interface UnitData {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  team: TeamMember[];
}

export const unitsData: Record<string, UnitData> = {
  core: {
    id: "core",
    name: "CORE",
    subtitle: "Central operations & strategic direction",
    description: "The foundation of Arte Department. Strategy, leadership and cohesion.",
    team: [
      { 
        name: "Anderson Beher", 
        role: "Founder · Executive Director", 
        photo: andersonBeher,
        description: "Responsible for defining the strategic vision of Arte Department, overseeing creative direction, partnerships, and long-term positioning. Acts as the central decision-making force connecting all creative units into a cohesive system."
      },
      { 
        name: "Helena Duarte", 
        role: "Legal Affairs & Rights Management", 
        photo: helenaDuarte,
        description: "Oversees legal structures, contracts, and intellectual property management. Ensures that all releases, collaborations, and operations align with industry regulations and long-term rights protection."
      },
      { name: "Marcos Vinícius", role: "Operations Coordinator" },
      { name: "Renata Lopes", role: "Strategic Planning" },
      { name: "Eduardo Farias", role: "Business Development" },
    ],
  },
  pulse: {
    id: "pulse",
    name: "PULSE",
    subtitle: "Music production & sound design",
    description: "Responsible for sound creation and technical quality.",
    team: [
      { 
        name: "Wagner Stelzner", 
        role: "Music Producer · Sound Direction", 
        photo: wagnerStelzner,
        description: "Leads musical direction and sound identity, shaping the sonic character of releases. Focused on production quality, artistic coherence, and technical excellence."
      },
      { 
        name: "Kleverson P. Cruz", 
        role: "Mix & Master Engineer", 
        photo: "/lovable-uploads/02ab88e1-e7c9-4a9e-8d61-742dfee4c7db.jpg",
        description: "Responsible for final sound refinement, balancing, and mastering processes. Ensures technical precision and industry-standard quality across all audio outputs."
      },
      { name: "Caio Mendes", role: "Audio Engineering Support" },
      { name: "Felipe Rocha", role: "Technical Session Assistant" },
      { name: "Bruno Teixeira", role: "Production Workflow Support" },
    ],
  },
  cell: {
    id: "cell",
    name: "CELL",
    subtitle: "Artist development & management",
    description: "Talent development, guidance and positioning.",
    team: [
      { 
        name: "Isabela Moura", 
        role: "Artist Manager", 
        photo: isabelaMoura,
        description: "Manages artist development, career strategy, and communication between artists and the label structure. Focused on long-term growth, positioning, and professional alignment within the electronic music ecosystem."
      },
      { 
        name: "Ana Carolina Martins", 
        role: "Creative Supervisor", 
        photo: anaCarolinaMartins,
        description: "Coordinates creative processes across projects, ensuring consistency between concept, execution, and final delivery. Acts as a bridge between artistic vision and operational reality."
      },
      { name: "Mariana Azevedo", role: "Artist Relations" },
      { name: "Rafael Cunha", role: "Talent Coordination" },
      { name: "Paula Nogueira", role: "Career Development Assistant" },
    ],
  },
  lab: {
    id: "lab",
    name: "LAB",
    subtitle: "Experimental projects & R&D",
    description: "Research, testing and conceptual exploration.",
    team: [
      { 
        name: "Arthur Neves", 
        role: "Creative Research Lead", 
        photo: arturNeves,
        description: "Leads experimental research initiatives, exploring new creative methodologies, concepts, and formats. Focused on testing ideas that may shape future projects and aesthetic directions."
      },
      { 
        name: "Lucas Barreto", 
        role: "Experimental Systems Designer", 
        photo: lucasBarreto,
        description: "Develops experimental structures and systems that support creative workflows. Works at the intersection of design, logic, and innovation, translating abstract concepts into functional frameworks."
      },
      { name: "Isabela Torres", role: "Concept Research" },
      { name: "Thiago Pires", role: "Prototype Development" },
      { name: "Natália Costa", role: "Creative Testing" },
    ],
  },
  vector: {
    id: "vector",
    name: "VECTOR",
    subtitle: "Visual identity & design systems",
    description: "Visual consistency and art direction.",
    team: [
      { 
        name: "Alan Prestes", 
        role: "Visual Design", 
        photo: alanPrestes,
        description: "Responsible for visual identity development, graphic systems, and visual coherence across releases and digital platforms. Focuses on clarity, impact, and conceptual alignment."
      },
      { 
        name: "Marina Albuquerque", 
        role: "Art Direction", 
        photo: marinaAlbuquerque,
        description: "Guides the artistic direction of visual outputs, defining aesthetic language, mood, and narrative. Ensures that each visual piece reinforces the brand's identity and conceptual depth."
      },
      { name: "Gustavo Lima", role: "Graphic Systems" },
      { name: "Clara Moreira", role: "Visual Consistency" },
      { name: "João Pedro Reis", role: "Motion & Layout Support" },
    ],
  },
  signal: {
    id: "signal",
    name: "SIGNAL",
    subtitle: "Communication & distribution",
    description: "Communication, visibility and release flow.",
    team: [
      { 
        name: "Leonardo Pacheco", 
        role: "Distribution Strategy", 
        photo: leonardoPacheco,
        description: "Develops and manages distribution strategies across digital platforms, ensuring optimal reach and positioning. Focused on data-driven decisions and long-term catalog performance."
      },
      { 
        name: "Carolina Freitas", 
        role: "Communications Lead", 
        photo: carolinaFreitas,
        description: "Oversees communication strategies, public presence, and messaging. Ensures consistency between brand voice, releases, and audience engagement across channels."
      },
      { name: "André Mota", role: "Platform Operations" },
      { name: "Beatriz Salles", role: "Content Coordination" },
      { name: "Rodrigo Nunes", role: "Release Monitoring" },
    ],
  },
};
