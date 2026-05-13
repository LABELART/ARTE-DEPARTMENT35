import { BeatportImageboard } from "@/components/Feeds/BeatportImageboard";

const TimelessFrequencySection = () => {
  return (
    <section className="relative border-t border-border overflow-hidden py-12 px-6 lg:px-12 bg-primary-foreground">
      <div className="container relative z-10 mx-auto">
        <h2 className="text-2xl md:text-4xl font-mono text-center mb-3 text-[#41d841] font-light">
          TIMELESS FREQUENCY
        </h2>
        <p className="text-sm text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
          Catalog highlights — live Beatport feed.
        </p>


        <BeatportImageboard />
      </div>
    </section>
  );
};

export default TimelessFrequencySection;
