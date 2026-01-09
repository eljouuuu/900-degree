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
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-background/95 backdrop-blur-md border-b border-border" 
          : "bg-transparent"
      }`}
    >
      <div className="container-tight">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" className="font-display text-2xl text-foreground">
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
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-6 border-t border-border animate-slow-fade-in">
            <div className="flex flex-col gap-4">
              <a 
                href="#menu" 
                className="font-body text-lg text-foreground py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Menu
              </a>
              <a 
                href="#about" 
                className="font-body text-lg text-foreground py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Our Story
              </a>
              <a 
                href="#location" 
                className="font-body text-lg text-foreground py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Visit Us
              </a>
              <Button variant="fire" size="lg" className="mt-4">
                Order Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
