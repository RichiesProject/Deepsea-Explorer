import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const links = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Operations", href: "#operations" },
  { name: "Safety", href: "#safety" },
  { name: "Training", href: "#training" },
  { name: "Fleet", href: "#fleet" },
  { name: "Gallery", href: "#gallery" },
  { name: "Team", href: "#team" },
  { name: "Careers", href: "#careers" },
];

function RDLogo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="RDdeepseaoffshore Engineering logo"
    >
      <rect width="40" height="40" rx="5" fill="#f59e0b" />
      <text
        x="20"
        y="20"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'Arial Black', 'Helvetica Neue', Arial, sans-serif"
        fontWeight="900"
        fontSize="17"
        letterSpacing="1"
        fill="#0a1628"
      >
        RD
      </text>
    </svg>
  );
}

function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (href.startsWith("#")) {
    e.preventDefault();
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
}

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.6,
        delay: prefersReducedMotion ? 0 : 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          onClick={(e) => handleNavClick(e, "#")}
          className="flex items-center gap-4 z-50"
        >
          <RDLogo size={38} />
          <span className="font-bold text-base md:text-lg tracking-wide hidden sm:block">
            RDdeepseaoffshore Engineering<span className="text-primary">.</span>
          </span>
          <span className="font-bold text-base tracking-wide sm:hidden">
            RDdeepsea<span className="text-primary">.</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          <ul className="flex items-center gap-5">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors tracking-wide"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="text-sm font-bold text-primary-foreground bg-primary px-5 py-2.5 hover:bg-primary/90 transition-colors uppercase tracking-wider"
          >
            Get in Touch
          </a>
        </nav>

        <button
          className="lg:hidden text-white z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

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
                      onClick={(e) => {
                        handleNavClick(e, link.href);
                        closeMobileMenu();
                      }}
                      className="text-2xl font-bold text-white hover:text-primary transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={(e) => {
                  handleNavClick(e, "#contact");
                  closeMobileMenu();
                }}
                className="mt-4 text-lg font-bold text-primary-foreground bg-primary px-8 py-4 hover:bg-primary/90 transition-colors uppercase tracking-wider"
              >
                Get in Touch
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
