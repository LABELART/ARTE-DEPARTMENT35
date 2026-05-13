import { Download, Headphones, Music, Sliders, Package } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import BackButton from "@/components/BackButton";
import workshipLogo from "@/assets/hero-logo-workship.png";

const fadeInLeft = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};
const fadeInRight = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

interface Product {
  name: string;
  description: string;
  price: string;
  type: string;
  icon: React.ReactNode;
  tag?: string;
}

const products: Product[] = [
  {
    name: "Subversive House Vol. 1",
    description: "500+ one-shots, loops e texturas projetados para a densidade do Subversive House. Kick layers, percussão industrial e atmosferas de alta pressão.",
    price: "€49.00",
    type: "Sample Pack",
    icon: <Music className="w-5 h-5" />,
  },
  {
    name: "Neural Synth — Serum Presets",
    description: "128 presets de Serum, otimizados para leads ácidos, pads atmosféricos e basslines pesadas.",
    price: "€39.00",
    type: "Preset Pack",
    icon: <Sliders className="w-5 h-5" />,
  },
  {
    name: "Frequency Architect Plugin",
    description: "Plugin exclusivo de processamento de áudio. Moldagem espectral, saturação analógica e compressão multi-banda.",
    price: "€89.00",
    type: "Plugin",
    icon: <Headphones className="w-5 h-5" />,
  },
  {
    name: "128 BPM Toolkit",
    description: "O pack definitivo para o produtor de tech house. Drum patterns, FX chains, MIDI templates e presets de mixing.",
    price: "€59.00",
    type: "Production Kit",
    icon: <Package className="w-5 h-5" />,
  },
  {
    name: "Starter Pack — Free",
    description: "Para novos produtores sentirem a densidade. 50 samples, 10 presets de Serum e 5 MIDI patterns. Zero custo, qualidade máxima.",
    price: "FREE",
    type: "Starter Pack",
    icon: <Download className="w-5 h-5" />,
    tag: "FREE",
  },
  {
    name: "Arte Department FX Chain",
    description: "Cadeia de efeitos proprietária usada nas produções oficiais do selo. Inclui templates de Ableton, Logic e FL Studio.",
    price: "€35.00",
    type: "FX Chain",
    icon: <Sliders className="w-5 h-5" />,
  },
];

const SensoryBeat = () => {
  return (
    <Layout>
      <SEOHead
        title="Sensory Beat — ARTE DEPARTMENT"
        description="A arquitetura sonora da Arte Department em suas mãos. Ferramentas de elite para quem constrói o futuro da música eletrônica."
        path="/sensory-beat"
        image="https://artedepatmentlabel.lovable.app/og/og-units-system.jpg"
      />

      <div className="fixed top-24 left-6 lg:left-12 z-40">
        <BackButton />
      </div>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 lg:px-12 overflow-hidden">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="flex flex-col items-center text-center">
            <img src={workshipLogo} alt="Workship" className="h-48 md:h-72 mb-8 object-contain" />
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Workship Music Culture</p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-mono mb-6">SENSORY BEAT</h1>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">
              A arquitetura sonora da Arte Department em suas mãos. Ferramentas de elite para quem constrói o futuro da música eletrônica.
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-6">For DJs & Producers</p>
          </motion.div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 px-6 lg:px-12 border-t border-border">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInLeft} className="mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Digital Arsenal</p>
            <h2 className="text-2xl md:text-4xl font-mono">PRODUCTION TOOLS</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, i) => (
              <motion.div key={product.name} className="group border border-border p-8 hover:border-primary/50 transition-all duration-500 flex flex-col" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={i % 2 === 0 ? fadeInLeft : fadeInRight}>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary/50 transition-colors">
                      {product.icon}
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{product.type}</span>
                  </div>
                  {product.tag && (
                    <span className="text-[10px] uppercase tracking-[0.2em] bg-primary text-primary-foreground px-3 py-1 font-semibold">{product.tag}</span>
                  )}
                </div>
                <h3 className="text-lg font-mono mb-3 group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{product.description}</p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-border">
                  <span className="text-xl font-mono text-primary font-bold">{product.price}</span>
                  <button className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors">
                    <Download className="w-4 h-4" />
                    <span>{product.price === "FREE" ? "Download" : "Purchase"}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 lg:px-12 border-t border-border">
        <div className="container mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">Start Free</p>
            <h2 className="text-2xl md:text-4xl font-mono mb-6">SINTA A DENSIDADE</h2>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto mb-8">
              Baixe o Starter Pack gratuito e descubra por que os produtores do sistema não voltam atrás.
            </p>
            <button className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] border border-primary text-primary px-8 py-4 hover:bg-primary hover:text-primary-foreground transition-colors">
              <Download className="w-4 h-4" />
              <span>Download Starter Pack</span>
            </button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default SensoryBeat;
