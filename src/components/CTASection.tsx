import { Button } from "@/components/ui/button";
import { MapPin, Phone } from "lucide-react";
import { AnimatedSection } from "@/hooks/use-scroll-animation";

const CTASection = () => {
  return (
    <section className="section-padding bg-gradient-cream relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-fire/10 rounded-full blur-3xl" />
      
      <div className="container-tight relative z-10">
        <AnimatedSection animation="scale" className="text-center max-w-3xl mx-auto">
          <span className="text-fire text-sm font-body tracking-widest uppercase mb-4 block">
            Ready?
          </span>
          <h2 className="heading-lg font-display text-foreground mb-6">
            Taste the Difference.
          </h2>
          <p className="body-lg text-muted-foreground mb-10">
            Real Italian pizza, made with intention. No shortcuts, no compromises.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button variant="fire" size="xl">
              Order Pickup
            </Button>
            <Button variant="fireOutline" size="xl">
              View Menu
            </Button>
          </div>

          {/* Location */}
          <div id="location" className="inline-flex flex-col sm:flex-row items-center gap-6 text-muted-foreground">
            <a 
              href="#" 
              className="flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <MapPin className="w-5 h-5 text-fire" />
              <span className="font-body">Get Directions</span>
            </a>
            <div className="hidden sm:block w-px h-4 bg-border" />
            <a 
              href="tel:+20000000000" 
              className="flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Phone className="w-5 h-5 text-fire" />
              <span className="font-body">Call Us</span>
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CTASection;
