import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-pizza.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 lg:pt-0">
      {/* Split Layout */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-8 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Brand Mark */}
            <div className="mb-4 lg:mb-6 animate-slow-fade-in">
              <span className="inline-block px-3 py-1 lg:px-4 lg:py-1.5 bg-fire/10 text-fire text-xs font-semibold tracking-widest uppercase rounded-full">
                Authentic Italian
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-foreground leading-tight mb-4 lg:mb-6 animate-slow-slide-up opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
              Real Pizza.
              <br />
              <span className="text-fire">Real Flavor.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-6 lg:mb-8 animate-slow-slide-up opacity-0" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
              Neapolitan-style pizza made with passion, premium ingredients, and 900° of pure heat.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start animate-slow-slide-up opacity-0" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
              <Button variant="fire" size="lg" className="w-full sm:w-auto">
                Order Pickup
              </Button>
              <Button variant="fireOutline" size="lg" className="w-full sm:w-auto">
                View Menu
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-6 sm:gap-8 justify-center lg:justify-start mt-8 lg:mt-12 pt-6 lg:pt-8 border-t border-border animate-slow-fade-in opacity-0" style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}>
              <div className="text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-display font-bold text-foreground">900°</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Perfect Heat</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-display font-bold text-foreground">48h</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Dough Ferment</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-display font-bold text-foreground">100%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Fresh Daily</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="order-1 lg:order-2 relative animate-slow-fade-in">
            <div className="relative aspect-square max-w-xs sm:max-w-sm mx-auto lg:max-w-none">
              {/* Decorative circle */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-fire/20 to-accent/20 blur-3xl" />
              
              {/* Main image */}
              <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={heroImage} 
                  alt="Authentic Neapolitan pizza" 
                  className="w-full h-full object-cover aspect-square"
                />
              </div>
              
              {/* Floating badge - hidden on small mobile */}
              <div className="hidden sm:block absolute -bottom-4 -left-4 lg:-left-8 bg-card p-3 lg:p-4 rounded-xl lg:rounded-2xl shadow-lg border border-border">
                <div className="flex items-center gap-2 lg:gap-3">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-fire/10 rounded-full flex items-center justify-center">
                    <span className="text-xl lg:text-2xl">🔥</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-xs lg:text-sm">Wood Fired</div>
                    <div className="text-xs text-muted-foreground">Traditional Oven</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
