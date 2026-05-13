import { ArrowRight, Lock, Radio } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import BackButton from "@/components/BackButton";
import GlitchHeadline from "@/components/artera/GlitchHeadline";
import TechnicalLoader from "@/components/artera/TechnicalLoader";
import { useActiveCycle } from "@/hooks/useActiveCycle";
import arteraLogo from "@/assets/hero-logo-artera.png";
import vitrineArtera1 from "@/assets/vitrine-artera128-1.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" as const } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.5, ease: "easeOut" as const } },
};

// Pieces — front/back hover swap (using the available vitrine + variants)
const products = [
  {
    id: "01",
    name: "TODO MUNDO EM PÂNICO",
    code: "128.01 / A",
    front: vitrineArtera1,
    back: vitrineArtera1,
    href: "https://umapenca.com/artera-128/",
  },
  {
    id: "02",
    name: "WALKING DEAD PROTOCOL",
    code: "128.01 / B",
    front: vitrineArtera1,
    back: vitrineArtera1,
    href: "https://umapenca.com/artera-128/",
  },
  {
    id: "03",
    name: "INIT SEQUENCE / CORE",
    code: "128.01 / C",
    front: vitrineArtera1,
    back: vitrineArtera1,
    href: "https://umapenca.com/artera-128/",
  },
  {
    id: "04",
    name: "FREQUENCY MARK",
    code: "128.01 / D",
    front: vitrineArtera1,
    back: vitrineArtera1,
    href: "https://umapenca.com/artera-128/",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

const Artera128 = () => {
  const cycle = useActiveCycle();
  const isActive = cycle.status === "ACTIVE";

  return (
    <Layout>
      <SEOHead
        title="ARTERA 128 — ARTE DEPARTMENT"
        description="1 coleção. 2 ciclos de acesso. 8 semanas. O sistema fechado da ARTERA 128."
        path="/artera-128"
        image="https://artedepatmentlabel.lovable.app/og/og-units-system.jpg"
      />

      <div className="fixed top-24 left-6 lg:left-12 z-40">
        <BackButton />
      </div>

      {/* 1. HERO */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 lg:px-12 pt-32 pb-20 overflow-hidden bg-background scanline-overlay">
        {/* Technical grid lines */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="relative z-10 text-center max-w-4xl">
          {/* Logo Artera — destaque, +3x do tamanho original */}
          <img
            src={arteraLogo}
            alt="ARTERA 128"
            className="h-40 md:h-64 lg:h-72 mx-auto mb-12 object-contain drop-shadow-[0_0_40px_hsl(var(--primary)/0.25)]"
          />

          <p className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-muted-foreground mb-8 font-mono">
            ━━ Drop System / Closed Cycle ━━
          </p>

          <GlitchHeadline className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight mb-8 leading-[1.1] text-foreground">
            <>
              1 coleção. 2 ciclos de acesso.
              <br />
              <span className="text-primary">8 semanas.</span>
            </>
          </GlitchHeadline>

          <motion.p variants={fadeInUp} className="text-base md:text-lg text-muted-foreground mb-3 font-light">
            Dois ciclos de 128 horas definem o acesso.
          </motion.p>
          <motion.p variants={fadeInUp} className="text-base md:text-lg text-muted-foreground mb-10 font-light">
            Semana 1 e semana 5.
          </motion.p>

          <motion.p variants={fadeInUp} className="text-sm text-muted-foreground/80 max-w-xl mx-auto mb-14 italic">
            É nesse intervalo que o sistema acontece.
            <br />
            Fora disso, é apenas produto.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#drop"
              className="inline-flex items-center justify-center gap-3 text-xs uppercase tracking-[0.3em] bg-primary text-primary-foreground px-8 py-4 hover:bg-primary/90 transition-colors"
            >
              <span>Acessar Drop</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#system"
              className="inline-flex items-center justify-center gap-3 text-xs uppercase tracking-[0.3em] border border-foreground/30 text-foreground px-8 py-4 hover:border-primary hover:text-primary transition-colors"
            >
              <span>Entender o Sistema</span>
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. ACCESS SYSTEM */}
      <section id="system" className="relative py-24 px-6 lg:px-12 border-t border-border/30 bg-background">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-4 font-mono">━ 02 ━</p>
            <h2 className="text-2xl md:text-4xl font-mono tracking-tight text-foreground">THE ACCESS SYSTEM</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/30 border border-border/30">
            {[
              { label: "Cycle 01", value: "128h", week: "Semana 1", desc: "Abertura do sistema. Primeiros acessos." },
              { label: "Cycle 02", value: "128h", week: "Semana 5", desc: "Última janela ativa." },
              { label: "Duration", value: "8 Weeks", week: "Total", desc: "Após isso, a coleção desaparece." },
            ].map((c, i) => (
              <motion.div
                key={c.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: i * 0.15 }}
                className="bg-background p-8 md:p-10 hover:bg-card/50 transition-colors duration-700"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-mono mb-6">{c.label}</p>
                <p className="text-4xl md:text-5xl font-light text-foreground mb-2 font-mono">{c.value}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-primary mb-6">{c.week}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mt-12 text-xs uppercase tracking-[0.4em] text-muted-foreground font-mono"
          >
            ━━ No restock. No repetition. ━━
          </motion.p>
        </div>
      </section>

      {/* 3. DROP ATUAL — Grid expandido com hover swap front/back */}
      <section id="drop" className="relative py-24 px-6 lg:px-12 border-t border-border/30 bg-background">
        <div className="container mx-auto max-w-6xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-4 font-mono">━ 03 / Active Drop ━</p>
            <h2 className="text-2xl md:text-4xl font-mono tracking-tight text-foreground mb-4">
              CODE 128.01 — INIT SEQUENCE
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              Disponível por tempo limitado dentro do ciclo ativo.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: i * 0.12 }}
                className="group"
              >
                <div className="relative overflow-hidden aspect-[3/4] mb-5 border border-border/30 bg-card">
                  {/* Front */}
                  <img
                    src={product.front}
                    alt={`${product.name} — front`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 group-hover:opacity-0"
                  />
                  {/* Back (hover swap) */}
                  <img
                    src={product.back}
                    alt={`${product.name} — back`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 scale-105"
                  />
                  <div className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] text-foreground/80 font-mono bg-background/80 backdrop-blur px-3 py-1.5 z-10">
                    {product.code}
                  </div>
                  <div className="absolute bottom-4 right-4 text-[9px] uppercase tracking-[0.3em] text-background bg-primary/90 px-2 py-1 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    Hover · Back
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-mono">Init Sequence</p>
                  <h3 className="text-base md:text-lg font-light tracking-wide text-foreground">{product.name}</h3>
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-foreground border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary transition-colors"
                  >
                    <span>Acessar Peça</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TIMER / CYCLE STATUS — conectado ao backend */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-border/30 bg-card/30 overflow-hidden">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center">
            <div
              className={`inline-flex items-center gap-3 mb-8 px-4 py-2 border ${
                isActive ? "border-primary/40 bg-primary/5" : "border-muted-foreground/20 bg-muted/10"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isActive ? "bg-primary animate-pulse" : "bg-muted-foreground/50"
                }`}
              />
              <span
                className={`text-[10px] uppercase tracking-[0.4em] font-mono ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Cycle Status: {cycle.status}
              </span>
            </div>

            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-10 font-mono">
              ━━ Access Window ━━
            </p>

            {/* Countdown */}
            <div className="flex justify-center mb-10">
              <div className="flex items-end gap-3 font-mono">
                {[
                  { v: cycle.hours, l: "Hours" },
                  { v: cycle.minutes, l: "Min" },
                  { v: cycle.seconds, l: "Sec" },
                ].map((seg, idx) => (
                  <div key={seg.l} className="flex items-end gap-3">
                    <div className="flex flex-col items-center">
                      <span className="text-5xl md:text-7xl text-foreground tracking-wider tabular-nums">
                        {pad(seg.v)}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-2">
                        {seg.l}
                      </span>
                    </div>
                    {idx < 2 && (
                      <span className="text-3xl md:text-5xl text-muted-foreground/40 pb-6">:</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Technical loader */}
            <div className="max-w-md mx-auto mb-8 p-4 border border-border/30 bg-background/50">
              <TechnicalLoader />
            </div>

            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              {isActive
                ? "Quando o contador chegar a zero, a janela é selada."
                : cycle.status === "LOADING"
                ? "Sincronizando com o sistema…"
                : "Nenhum ciclo ativo. Aguardando próxima janela."}
            </p>
            {cycle.cycleTitle && (
              <p className="mt-4 text-[10px] uppercase tracking-[0.4em] text-primary/70 font-mono">
                ━ {cycle.cycleTitle} ━
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* 5. MANIFESTO — SENSORY BEAT */}
      <section className="relative py-28 px-6 lg:px-12 border-t border-border/30 bg-background">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-6 font-mono">━ Manifesto ━</p>
            <h2 className="text-2xl md:text-4xl font-mono tracking-tight text-foreground mb-12">SENSORY BEAT</h2>

            <div className="space-y-6 text-base md:text-lg font-light leading-relaxed text-muted-foreground">
              <p>
                Artera 128 não veste corpos —
                <br />
                <span className="text-foreground">codifica identidades.</span>
              </p>
              <p>Nascida no underground, construída para quem entende a pista.</p>
              <p>
                Operamos em frequência.
                <br />
                <span className="text-foreground">Sem tendência. Sem ruído.</span>
              </p>
              <p className="italic">
                Cada coleção existe por um ciclo.
                <br />
                Depois disso, desaparece.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. ECOSSISTEMA */}
      <section className="relative py-24 px-6 lg:px-12 border-t border-border/30 bg-background">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-14">
            <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-4 font-mono">━ Ecosystem ━</p>
            <h2 className="text-xl md:text-2xl font-mono tracking-tight text-foreground">CONNECTED SYSTEMS</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border/30 border border-border/30">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-background p-10 group"
            >
              <Radio className="w-5 h-5 text-primary mb-6" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-mono mb-3">
                Protocol Active
              </p>
              <h3 className="text-2xl font-light text-foreground mb-3">NO SLEEP</h3>
              <p className="text-sm text-muted-foreground mb-8">Onde o ciclo acontece.</p>
              <Link
                to="/no-sleep"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-foreground border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary transition-colors"
              >
                <span>Entrar no Protocolo</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: 0.15 }}
              className="bg-background p-10 group"
            >
              <Lock className="w-5 h-5 text-primary mb-6" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-mono mb-3">
                Access Layer
              </p>
              <h3 className="text-2xl font-light text-foreground mb-3">INTERPLAY</h3>
              <p className="text-sm text-muted-foreground mb-8">Onde o sistema se expande.</p>
              <Link
                to="/inner-circle"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-foreground border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary transition-colors"
              >
                <span>Acessar Interplay</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. MICROCOPY FOOTER */}
      <section className="relative py-16 px-6 lg:px-12 border-t border-border/30 bg-card/30 overflow-hidden">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-[10px] md:text-xs uppercase tracking-[0.4em] text-muted-foreground font-mono">
            <span>8 Weeks Only</span>
            <span className="text-muted-foreground/30">/</span>
            <span>128h Access Cycles</span>
            <span className="text-muted-foreground/30">/</span>
            <span>No Restock</span>
            <span className="text-muted-foreground/30">/</span>
            <span>End of Cycle = End of Access</span>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Artera128;
