import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled || isMobileMenuOpen
            ? "bg-background/98 backdrop-blur-md shadow-sm" 
            : "bg-background/80 backdrop-blur-sm"
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="/" className="font-display text-2xl text-foreground font-bold">
              900<span className="text-fire">°</span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#menu" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
                Menu
              </a>
              <a href="#about" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
                Our Story
              </a>
              <a href="#location" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
                Visit Us
              </a>
              <Button variant="fire" size="sm">
                Order Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 rounded-full bg-muted/50 hover:bg-muted transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-foreground" />
              ) : (
                <Menu className="w-5 h-5 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-background transition-all duration-300 md:hidden ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        style={{ top: '64px' }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 px-6">
          <a 
            href="#menu" 
            className="font-display text-2xl text-foreground hover:text-fire transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Menu
          </a>
          <a 
            href="#about" 
            className="font-display text-2xl text-foreground hover:text-fire transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Our Story
          </a>
          <a 
            href="#location" 
            className="font-display text-2xl text-foreground hover:text-fire transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Visit Us
          </a>
          <Button 
            variant="fire" 
            size="xl" 
            className="mt-4 w-full max-w-xs"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Order Now
          </Button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
