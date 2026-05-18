import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Operations", href: "#operations" },
  { name: "Safety", href: "#safety" },
  { name: "Training", href: "#training" },
  { name: "Fleet", href: "#fleet" },
  { name: "Team", href: "#team" },
  { name: "Careers", href: "#careers" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/90 backdrop-blur-md border-b border-border py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 z-50">
          <div className="w-8 h-8 bg-primary flex items-center justify-center">
            <span className="text-background font-black text-xl">R</span>
          </div>
          <span className="font-bold text-lg md:text-xl tracking-wide hidden sm:block">
            RDdeepseaoffshore Engineering<span className="text-primary">.</span>
          </span>
          <span className="font-bold text-lg md:text-xl tracking-wide sm:hidden">
            RDdeepsea<span className="text-primary">.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors tracking-wide"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <a 
            href="#contact" 
            className="text-sm font-bold text-primary-foreground bg-primary px-5 py-2.5 hover:bg-primary/90 transition-colors uppercase tracking-wider"
          >
            Get in Touch
          </a>
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          className="lg:hidden text-white z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-0 left-0 w-full h-screen bg-background flex flex-col items-center justify-center gap-8 z-40"
            >
              <ul className="flex flex-col items-center gap-6 text-center">
                {links.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href} 
                      className="text-2xl font-bold text-white hover:text-primary transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              <a 
                href="#contact" 
                className="mt-4 text-lg font-bold text-primary-foreground bg-primary px-8 py-4 hover:bg-primary/90 transition-colors uppercase tracking-wider"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get in Touch
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
