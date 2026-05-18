function handleFooterNav(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (href.startsWith("#") && href !== "#") {
    e.preventDefault();
    const el = document.getElementById(href.slice(1));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function RDLogoFooter() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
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

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-14">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <RDLogoFooter />
              <span className="font-bold tracking-wide text-white text-lg">
                RDdeepseaoffshore<span className="text-primary">.</span>
              </span>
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
                <span className="text-white font-semibold block">Phone</span>
                <a href="tel:+12544102490" className="hover:text-primary transition-colors">+12544102490</a>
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
