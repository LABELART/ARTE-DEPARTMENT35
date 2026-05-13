import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import BackButton from "@/components/BackButton";
import { FeaturedFeed } from "@/components/Feeds/FeaturedFeed";
import beatportCard from "@/assets/signal/beatport-card.jpg";
import midiaCard from "@/assets/signal/midia-card.jpg";
import symphonicCard from "@/assets/signal/symphonic-card.jpg";

const fadeInLeft = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

// Editorial slides — now driven by images (carousel of the 3 dispatch panels)
const editorialSlides = [
  { tag: "BEATPORT", image: beatportCard, alt: "Convite do Beatport — O selo de reconhecimento" },
  { tag: "MIDiA RESEARCH", image: midiaCard, alt: "Conexão Londres — MIDiA Research" },
  { tag: "SYMPHONIC", image: symphonicCard, alt: "Symphonic — Pioneirismo Tech / Aria.AI" },
];

// Partnerships — now expandable buttons revealing full editorial copy
const partners = [
  {
    name: "Beatport",
    category: "Technical excellence",
    tag: "BEATPORT",
    title: "A Nova Engenharia do Sucesso: Arte Department Conquista o Topo dos Charts de DJs no Beatport",
    text: "A excelência técnica da Arte Department acaba de ser validada pela maior plataforma de música eletrônica do mundo. Em um movimento sem precedentes para o selo, nossos curadores foram convidados a integrar o ecossistema estratégico do Beatport, ocupando as primeiras páginas das listas globais de DJs durante o mês de abril. Este marco não é apenas estatístico; é a prova de que nossa metodologia de 'prioridade ao DJ' está redefinindo o fluxo de vendas do setor.",
  },
  {
    name: "MIDiA Research",
    category: "Intelligence Analytics",
    tag: "MIDiA RESEARCH",
    title: "Inteligência de Vanguarda: Arte Department Integra o Painel Global de Especialistas da MIDiA Research",
    text: "Estar à frente do mercado exige acesso aos dados que o mercado ainda não viu. É com orgulho que anunciamos nossa integração ao restrito painel de especialistas da MIDiA Research, a principal autoridade global em análise de tendências de entretenimento e tecnologia. Esta conexão estratégica nos permite não apenas acessar relatórios de alto impacto antes do mainstream, mas participar ativamente na construção das métricas que regerão a próxima década da música eletrônica.",
  },
  {
    name: "Symphonic",
    category: "Technology Aria.AI",
    tag: "ARTIFICIAL INTELLIGENCE",
    title: "Human-in-the-Loop: Como a Arte Department está Moldando a Simbiose entre I.A. e Música",
    text: "Na Arte Department, não enxergamos a Inteligência Artificial como uma ferramenta de substituição, mas como um catalisador da visão humana. Como beta testers de tecnologias de ponta como a Aria (Symphonic), estamos liderando o diálogo sobre a 'IA Ética e Técnica'. Nossa filosofia — Complexa na Construção, Visceral na Execução — utiliza algoritmos para potencializar a densidade do Subversive House, garantindo que a alma da produção permaneça humana, enquanto a escala de alcance se torna infinita.",
  },
];

const Signal = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openPartner, setOpenPartner] = useState<number | null>(null);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % editorialSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + editorialSlides.length) % editorialSlides.length);

  return (
    <Layout>
      <SEOHead
        title="Signal — ARTE DEPARTMENT"
        description="Featured Artist, editorial dispatch and philosophy-aligned partnerships from Arte Department."
        path="/signal"
        image="https://artedepatmentlabel.lovable.app/og/og-units-system.jpg"
      />

      <div className="fixed top-24 left-6 lg:left-12 z-40">
        <BackButton />
      </div>

      {/* Hero */}
      <section className="relative pt-32 pb-12 px-6 lg:px-12 overflow-hidden">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">Signal Operations</p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-mono mb-8">SIGNAL</h1>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">
              Featured artists, editorial dispatch, and philosophy-aligned partnerships.
            </p>
          </motion.div>
        </div>
      </section>

      {/* TOPO — FEATURED ARTIST */}
      <section className="py-16 px-6 lg:px-12 border-t border-border">
        <div className="container mx-auto max-w-6xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInLeft} className="mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Featured Artist</p>
            <h2 className="text-2xl md:text-4xl font-mono">FEATURED HIGHLIGHTS</h2>
          </motion.div>
          <FeaturedFeed />
        </div>
      </section>

      {/* MEIO — EDITORIAL FEED (image carousel) */}
      <section className="py-16 px-6 lg:px-12 border-t border-border">
        <div className="container mx-auto max-w-6xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInLeft} className="mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Editorial Feed</p>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl md:text-4xl font-mono">FREQUENCY DISPATCH</h2>
              <div className="flex gap-2">
                <button
                  onClick={prevSlide}
                  aria-label="Previous editorial"
                  className="w-10 h-10 border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  aria-label="Next editorial"
                  className="w-10 h-10 border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>

          <div className="relative overflow-hidden border border-border bg-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative"
              >
                <span className="absolute top-4 left-4 z-10 inline-block text-[10px] uppercase tracking-[0.3em] bg-primary text-primary-foreground px-3 py-1 font-semibold">
                  {editorialSlides[currentSlide].tag}
                </span>
                <img
                  src={editorialSlides[currentSlide].image}
                  alt={editorialSlides[currentSlide].alt}
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex gap-2 mt-6 justify-center">
            {editorialSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`w-8 h-1 transition-colors ${i === currentSlide ? "bg-primary" : "bg-border"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* RODAPÉ — PHILOSOPHY-ALIGNED PARTNERSHIPS (expandable buttons) */}
      <section className="py-16 px-6 lg:px-12 border-t border-border">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInLeft} className="mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Philosophy-Aligned</p>
            <h2 className="text-2xl md:text-4xl font-mono">PARTNERSHIPS</h2>
            <p className="text-xs text-muted-foreground mt-3">Tap a partner to reveal the dispatch.</p>
          </motion.div>

          <div className="flex flex-col gap-3">
            {partners.map((partner, i) => {
              const isOpen = openPartner === i;
              return (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="border border-border hover:border-primary/50 transition-colors"
                >
                  <button
                    onClick={() => setOpenPartner(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
                  >
                    <div className="flex flex-col">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-1">
                        {partner.category}
                      </p>
                      <h3 className="text-lg md:text-xl font-mono group-hover:text-primary transition-colors">
                        {partner.name}
                      </h3>
                    </div>
                    <div className="flex-shrink-0 w-10 h-10 border border-border flex items-center justify-center group-hover:border-primary group-hover:text-primary transition-colors">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="overflow-hidden border-t border-border"
                      >
                        <div className="px-6 py-6">
                          <span className="inline-block text-[10px] uppercase tracking-[0.3em] bg-primary text-primary-foreground px-3 py-1 mb-4 font-semibold">
                            {partner.tag}
                          </span>
                          <h4 className="text-base md:text-lg font-mono mb-4 leading-tight">
                            {partner.title}
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {partner.text}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Artera 128 Store — moved INTO Partnerships block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 border border-primary/40 bg-card p-8 md:p-10 text-center"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">Now Available</p>
            <h3 className="text-2xl md:text-4xl font-mono mb-3">ARTERA 128 STORE</h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-xl mx-auto">
              Visit the official Arte Department / Artera 128 store on Umapenca.
            </p>
            <a
              href="https://umapenca.com/artera-128/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] border border-primary text-primary px-8 py-4 hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <span>Visit Store</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* CTA — Credentials */}
      <section className="py-20 px-6 lg:px-12 border-t border-border">
        <div className="container mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">Want the data?</p>
            <h2 className="text-3xl md:text-5xl font-mono mb-8">ACCESS OUR CREDENTIALS</h2>
            <Link to="/credentials" className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] border border-primary text-primary px-8 py-4 hover:bg-primary hover:text-primary-foreground transition-colors">
              <span>View Credentials</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Signal;
