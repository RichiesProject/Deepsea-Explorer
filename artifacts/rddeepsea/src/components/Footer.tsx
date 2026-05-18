export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary flex items-center justify-center">
              <span className="text-background font-black text-xl">R</span>
            </div>
            <span className="font-bold tracking-wide text-white">
              RDdeepseaoffshore Engineering
            </span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#about" className="text-sm text-muted-foreground hover:text-white transition-colors">About</a>
            <a href="#services" className="text-sm text-muted-foreground hover:text-white transition-colors">Services</a>
            <a href="#safety" className="text-sm text-muted-foreground hover:text-white transition-colors">HSE</a>
            <a href="#careers" className="text-sm text-muted-foreground hover:text-white transition-colors">Careers</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border/50 text-center">
          <p className="text-sm text-muted-foreground font-mono">
            &copy; 2025 RDdeepseaoffshore Engineering. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
