import pizzaMargherita from "@/assets/pizza-margherita.jpg";
import pizzaPicante from "@/assets/pizza-picante.jpg";
import pizzaQuattro from "@/assets/pizza-quattro.jpg";
import garlicBread from "@/assets/garlic-bread.jpg";
import { AnimatedSection } from "@/hooks/use-scroll-animation";

const menuItems = [
  {
    name: "Margherita",
    description: "San Marzano tomatoes, fresh mozzarella, basil, extra virgin olive oil",
    image: pizzaMargherita,
    tag: "Classic",
  },
  {
    name: "Picante",
    description: "Spicy salami, chili peppers, mozzarella, tomato sauce",
    image: pizzaPicante,
    tag: "Bold",
  },
  {
    name: "Quattro Formaggi",
    description: "Mozzarella, gorgonzola, parmesan, fontina — pure indulgence",
    image: pizzaQuattro,
    tag: "Rich",
  },
  {
    name: "Cheesy Garlic Bread",
    description: "Roasted garlic, melted mozzarella, fresh herbs",
    image: garlicBread,
    tag: "Starter",
  },
];

const SignatureItems = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-tight">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-fire text-sm font-body tracking-widest uppercase mb-4 block">
            Fan Favorites
          </span>
          <h2 className="heading-lg font-display text-foreground">
            Signature Creations
          </h2>
        </AnimatedSection>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {menuItems.map((item, index) => (
            <AnimatedSection
              key={index}
              delay={index * 100}
              animation="fade-up"
            >
              <div className="group relative bg-card rounded-lg overflow-hidden border border-border hover:border-fire/30 transition-all duration-500">
                {/* Image */}
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                
                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-background/90 backdrop-blur-sm text-fire text-xs font-body tracking-wider uppercase rounded-full border border-fire/20">
                    {item.tag}
                  </span>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/95 to-transparent p-6 pt-20">
                  <h3 className="font-display text-2xl text-foreground mb-2">
                    {item.name}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* More items teaser */}
        <AnimatedSection className="text-center mt-12" delay={400}>
          <p className="text-muted-foreground font-body mb-2">
            Plus Neapolitan, Pesto, Chicken Alfredo, Spinach Ravioli & more
          </p>
          <a 
            href="#menu" 
            className="inline-flex items-center gap-2 text-fire hover:text-fire-glow transition-colors font-body text-sm"
          >
            <span>Explore Full Menu</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default SignatureItems;
