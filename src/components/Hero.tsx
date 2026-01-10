import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-pizza.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/30 to-background/90" />
      
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_hsl(var(--background))_100%)]" />
      
      {/* Content */}
      <div className="relative z-10 container-tight text-center px-6">
        {/* Brand Mark */}
        <div className="mb-8 animate-slow-fade-in">
          <span className="inline-block px-4 py-2 border border-fire/40 rounded-full text-fire text-sm font-body tracking-widest uppercase">
            Est. Cairo
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="heading-xl font-display mb-6 animate-slow-slide-up opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
          Real Italian Pizza.
          <br />
          <span className="text-gradient-fire">No Shortcuts.</span>
        </h1>

        {/* Subheadline */}
        <p className="body-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-slow-slide-up opacity-0" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
          Authentic Neapolitan-style pizza, bold flavors, and quality you can taste.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slow-slide-up opacity-0" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
          <Button variant="fire" size="xl">
            Order Pickup
          </Button>
          <Button variant="fireOutline" size="xl">
            View Menu
          </Button>
        </div>

        {/* Secondary CTA */}
        <div className="mt-8 animate-slow-fade-in opacity-0" style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}>
          <a 
            href="#location" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-body text-sm tracking-wide"
          >
            <span>Visit Us</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-fire rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
