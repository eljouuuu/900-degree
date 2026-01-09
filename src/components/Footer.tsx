import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-charcoal border-t border-border">
      <div className="container-tight py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-3xl text-foreground mb-4">
              900<span className="text-fire">°</span>
            </h3>
            <p className="font-body text-muted-foreground text-sm mb-6">
              Authentic Italian Pizza. Done Right.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 flex items-center justify-center rounded-full border border-border hover:border-fire hover:text-fire transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 flex items-center justify-center rounded-full border border-border hover:border-fire hover:text-fire transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg text-foreground mb-4">Contact</h4>
            <ul className="space-y-3 font-body text-sm">
              <li>
                <a href="#" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                  <MapPin className="w-4 h-4 text-fire flex-shrink-0" />
                  <span>Cairo, Egypt</span>
                </a>
              </li>
              <li>
                <a href="tel:+20000000000" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                  <Phone className="w-4 h-4 text-fire flex-shrink-0" />
                  <span>+20 000 000 0000</span>
                </a>
              </li>
              <li>
                <a href="mailto:hello@900degrees.com" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                  <Mail className="w-4 h-4 text-fire flex-shrink-0" />
                  <span>hello@900degrees.com</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display text-lg text-foreground mb-4">Hours</h4>
            <ul className="space-y-2 font-body text-sm text-muted-foreground">
              <li className="flex justify-between">
                <span>Mon – Thu</span>
                <span className="text-foreground">12:00 – 11:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Fri – Sat</span>
                <span className="text-foreground">12:00 – 12:00 AM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-foreground">1:00 – 11:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container-tight py-6">
          <p className="text-center text-xs text-muted-foreground font-body">
            © {new Date().getFullYear()} 900 Degrees. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
