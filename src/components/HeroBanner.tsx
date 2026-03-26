import heroBanner from "@/assets/hero-banner.jpg";
import { Button } from "@/components/ui/button";

export default function HeroBanner() {
  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
      <img
        src={heroBanner}
        alt="Curated lifestyle collection"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/30 to-transparent" />
      <div className="absolute inset-0 flex items-center">
        <div className="container px-4 md:px-8">
          <div className="max-w-lg space-y-5 animate-fade-in">
            <p className="text-primary-foreground/80 text-sm uppercase tracking-[0.2em] font-medium">
              Spring Collection 2026
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
              Curated for the Everyday
            </h2>
            <p className="text-primary-foreground/70 text-base md:text-lg max-w-md">
              Thoughtfully crafted essentials that blend form and function.
            </p>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8"
            >
              Shop Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
