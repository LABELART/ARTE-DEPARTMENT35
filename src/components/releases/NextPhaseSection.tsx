import { SoundcloudImageboard } from "@/components/Feeds/SoundcloudImageboard";

const NextPhaseSection = () => {
  return (
    <section className="relative px-6 lg:px-12 border-t border-border py-12">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Catalog</p>
          <h2 className="text-3xl md:text-5xl font-mono text-[#3ed83b]">NEXT PHASE</h2>
          <p className="text-sm text-muted-foreground mt-3 max-w-2xl mx-auto">
            Previews of upcoming releases — direct from our SoundCloud feed.
          </p>
        </div>
        <SoundcloudImageboard />
      </div>
    </section>
  );
};

export default NextPhaseSection;
