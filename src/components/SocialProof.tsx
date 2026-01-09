import { Star } from "lucide-react";

const reviews = [
  { quote: "Hidden gem", author: "Ahmed M." },
  { quote: "Real Italian pizza", author: "Sarah K." },
  { quote: "Best pizza in Cairo", author: "Marco L." },
  { quote: "High quality ingredients", author: "Nour A." },
  { quote: "Will definitely be back", author: "David R." },
];

const SocialProof = () => {
  return (
    <section className="section-padding bg-gradient-warm">
      <div className="container-tight">
        {/* Rating Block */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-6 h-6 ${i < 4 ? 'fill-accent text-accent' : 'fill-accent/40 text-accent/40'}`} 
                />
              ))}
            </div>
            <span className="text-3xl font-display font-bold text-foreground">4.3</span>
          </div>
          <p className="text-muted-foreground font-body">
            Based on <span className="text-foreground font-medium">472+ reviews</span>
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {reviews.map((review, index) => (
            <div 
              key={index}
              className="group p-6 bg-card/50 border border-border rounded-lg hover:border-fire/30 transition-all duration-500 hover:shadow-warm"
            >
              <blockquote className="text-center">
                <p className="font-display text-xl text-foreground italic mb-4">
                  "{review.quote}"
                </p>
                <cite className="text-sm text-muted-foreground font-body not-italic">
                  — {review.author}
                </cite>
              </blockquote>
            </div>
          ))}
        </div>

        {/* Trust line */}
        <p className="text-center text-muted-foreground mt-12 font-body">
          Trusted by pizza lovers across Cairo
        </p>
      </div>
    </section>
  );
};

export default SocialProof;
