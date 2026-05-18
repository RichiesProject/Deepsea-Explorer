import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Careers() {
  return (
    <section id="careers" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="bg-secondary/30 border border-border p-8 md:p-16 relative overflow-hidden">
          {/* Abstract pattern */}
          <div className="absolute -right-20 -top-20 opacity-5 pointer-events-none">
            <svg width="400" height="400" viewBox="0 0 100 100">
              <path d="M0,0 L100,100 M100,0 L0,100" stroke="white" strokeWidth="2" fill="none" />
              <circle cx="50" cy="50" r="40" stroke="white" strokeWidth="2" fill="none" />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-12 bg-primary"></div>
                <span className="text-primary font-mono tracking-widest uppercase text-sm font-bold">Join the Crew</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Forge Your Career in the Deep.</h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed max-w-lg">
                We are always looking for driven, highly-skilled professionals who thrive in challenging environments. Whether offshore or onshore, your expertise powers our operations.
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider hover:opacity-80 transition-opacity">
                View Open Positions <ArrowRight size={18} />
              </a>
            </div>

            <div className="space-y-4">
              {[
                { role: "Subsea Engineer", location: "Offshore / Rotation" },
                { role: "Driller", location: "Offshore / Rotation" },
                { role: "ROV Supervisor", location: "Offshore / Rotation" },
                { role: "Project Manager", location: "Onshore HQ" }
              ].map((job, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border bg-background/50 hover:border-primary/50 transition-colors">
                  <div>
                    <h4 className="font-bold text-white text-lg">{job.role}</h4>
                    <p className="text-sm text-muted-foreground">{job.location}</p>
                  </div>
                  <button className="mt-4 sm:mt-0 px-4 py-2 border border-border text-sm font-bold hover:bg-white hover:text-black transition-colors uppercase">
                    Apply
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
