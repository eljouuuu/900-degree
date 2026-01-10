import ambianceImage from "@/assets/restaurant-ambiance.jpg";
import { AnimatedSection } from "@/hooks/use-scroll-animation";

const features = [
  { icon: "🪑", text: "Comfortable indoor seating" },
  { icon: "🌿", text: "Relaxed outdoor area" },
  { icon: "🤝", text: "Friendly hospitality" },
  { icon: "✨", text: "Fresh, never rushed" },
];

const Experience = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-tight">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <AnimatedSection animation="fade-right">
              <span className="text-fire text-sm font-body tracking-widest uppercase mb-4 block">
                The Atmosphere
              </span>
              <h2 className="heading-lg font-display text-foreground mb-6">
                Chill. Relaxed.
                <br />
                <span className="text-muted-foreground">Intentionally Slow.</span>
              </h2>

              <p className="body-md text-muted-foreground mb-8 leading-relaxed">
                No rush. No chaos. Just good conversation over great pizza. 
                Whether you're dining inside or out, our space is designed 
                for the kind of meals you remember.
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <AnimatedSection
                  key={index}
                  delay={index * 100}
                  animation="fade-up"
                >
                  <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                    <span className="text-2xl">{feature.icon}</span>
                    <span className="font-body text-sm text-foreground">{feature.text}</span>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* Image */}
          <AnimatedSection animation="fade-left" className="relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-warm">
              <img 
                src={ambianceImage} 
                alt="900 Degrees restaurant interior"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Quote overlay */}
            <div className="absolute -bottom-6 -left-6 max-w-xs bg-card p-6 rounded-lg border border-border shadow-warm">
              <p className="font-display text-lg italic text-foreground mb-2">
                "Quality ingredients take time."
              </p>
              <p className="text-sm text-muted-foreground font-body">
                — Craft over shortcuts
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Experience;
