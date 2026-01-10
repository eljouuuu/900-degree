import craftImage from "@/assets/craft-dough.jpg";
import { AnimatedSection } from "@/hooks/use-scroll-animation";

const craftPoints = [
  {
    title: "The Dough",
    description: "48-hour fermented dough creates the perfect texture — crispy outside, soft and airy inside.",
  },
  {
    title: "Proper Heat",
    description: "Our oven reaches the temperatures needed for authentic Neapolitan-style char and blistering.",
  },
  {
    title: "Quality First",
    description: "San Marzano tomatoes, fresh mozzarella, Italian olive oil. No compromises.",
  },
  {
    title: "Bold Flavors",
    description: "Intentional creativity with every combination. Traditional recipes, elevated execution.",
  },
];

const TheCraft = () => {
  return (
    <section className="section-padding bg-gradient-warm overflow-hidden">
      <div className="container-tight">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <AnimatedSection animation="fade-right" className="relative order-2 lg:order-1">
            <div className="aspect-[4/3] rounded-lg overflow-hidden">
              <img 
                src={craftImage} 
                alt="Artisan pizza making"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-fire/20 rounded-lg -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-fire/10 rounded-lg -z-10" />
          </AnimatedSection>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <AnimatedSection animation="fade-left">
              <span className="text-fire text-sm font-body tracking-widest uppercase mb-4 block">
                Our Philosophy
              </span>
              <h2 className="heading-lg font-display text-foreground mb-8">
                Built Around
                <br />
                <span className="text-gradient-fire">the Pizza.</span>
              </h2>
            </AnimatedSection>

            <div className="space-y-6">
              {craftPoints.map((point, index) => (
                <AnimatedSection
                  key={index}
                  delay={index * 100}
                  animation="fade-left"
                >
                  <div className="group flex gap-4">
                    <div className="flex-shrink-0 w-1 bg-border group-hover:bg-fire transition-colors duration-300 rounded-full" />
                    <div>
                      <h3 className="font-display text-lg text-foreground mb-1">
                        {point.title}
                      </h3>
                      <p className="font-body text-muted-foreground text-sm leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TheCraft;
