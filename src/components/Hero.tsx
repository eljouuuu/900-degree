import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-pizza.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Split Layout */}
      <div className="container mx-auto px-6 lg:px-12 py-24 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen">
          
          {/* Left Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left pt-20 lg:pt-0">
            {/* Brand Mark */}
            <div className="mb-6 animate-slow-fade-in">
              <span className="inline-block px-4 py-1.5 bg-fire/10 text-fire text-xs font-semibold tracking-widest uppercase rounded-full">
                Authentic Italian
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-foreground leading-tight mb-6 animate-slow-slide-up opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
              Real Pizza.
              <br />
              <span className="text-fire">Real Flavor.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8 animate-slow-slide-up opacity-0" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
              Neapolitan-style pizza made with passion, premium ingredients, and 900° of pure heat.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slow-slide-up opacity-0" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
              <Button variant="fire" size="lg">
                Order Pickup
              </Button>
              <Button variant="fireOutline" size="lg">
                View Menu
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 justify-center lg:justify-start mt-12 pt-8 border-t border-border animate-slow-fade-in opacity-0" style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-display font-bold text-foreground">900°</div>
                <div className="text-sm text-muted-foreground">Perfect Heat</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-display font-bold text-foreground">48h</div>
                <div className="text-sm text-muted-foreground">Dough Ferment</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-display font-bold text-foreground">100%</div>
                <div className="text-sm text-muted-foreground">Fresh Daily</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="order-1 lg:order-2 relative animate-slow-fade-in">
            <div className="relative aspect-square max-w-md mx-auto lg:max-w-none">
              {/* Decorative circle */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-fire/20 to-accent/20 blur-3xl" />
              
              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={heroImage} 
                  alt="Authentic Neapolitan pizza" 
                  className="w-full h-full object-cover aspect-square"
                />
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 lg:-left-8 bg-card p-4 rounded-2xl shadow-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-fire/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🔥</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">Wood Fired</div>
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
