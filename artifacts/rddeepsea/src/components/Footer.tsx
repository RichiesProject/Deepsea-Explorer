function handleFooterNav(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (href.startsWith("#") && href !== "#") {
    e.preventDefault();
    const el = document.getElementById(href.slice(1));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}


export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-14">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="mb-4">
              <img
                src="/images/rddeepsea-logo.png"
                alt="RDdeepseaoffshore Engineering"
                className="h-16 w-auto object-contain"
                style={{ filter: 'brightness(0.88) saturate(1.1)' }}
              />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Premier deep-sea and offshore engineering firm. Precision. Technology. Zero compromise.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono text-primary uppercase tracking-widest mb-4">Navigation</h4>
            <ul className="space-y-2">
              {[
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Operations", href: "#operations" },
                { label: "Fleet", href: "#fleet" },
                { label: "Our Team", href: "#team" },
                { label: "Careers", href: "#careers" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={(e) => handleFooterNav(e, l.href)}
                    className="text-sm text-muted-foreground hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono text-primary uppercase tracking-widest mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <span className="font-mono text-xs text-primary uppercase tracking-widest block mb-0.5">Phone</span>
                <a href="tel:+12544102490" className="text-white font-semibold hover:text-primary transition-colors">+1 (254) 410-2490</a>
              </li>
              <li>
                <span className="text-white font-semibold block">Email</span>
                <a href="mailto:robertsbarrybarnes0365@gmail.com" className="hover:text-primary transition-colors break-all">
                  robertsbarrybarnes0365@gmail.com
                </a>
              </li>
              <li>
                <span className="text-white font-semibold block">HQ</span>
                Belton, TX 76513
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground font-mono">
            &copy; 2025 RDdeepseaoffshore Engineering. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
