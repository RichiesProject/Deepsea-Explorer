import { motion } from "framer-motion";

export function Fleet() {
  return (
    <section id="fleet" className="py-24 bg-card border-y border-border">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary"></div>
            <span className="text-primary font-mono tracking-widest uppercase text-sm font-bold">Our Assets</span>
            <div className="h-px w-8 bg-primary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Iron & Steel.</h2>
          <p className="text-muted-foreground text-lg">
            A formidable fleet of specialized offshore assets, ready to deploy to the world's most demanding deepwater basins.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Deep Explorer I", type: "7th Gen Drillship", spec: "12,000ft Water Depth" },
            { name: "Ocean Titan", type: "Semi-Submersible", spec: "10,000ft Water Depth" },
            { name: "Subsea Vanguard", type: "Heavy Lift / Pipelay", spec: "4,000t Crane Capacity" },
            { name: "ROV Centurion", type: "Work-Class ROV", spec: "150HP / 4,000m Depth" },
            { name: "Marine Supporter", type: "PSV", spec: "DP2 Station Keeping" },
            { name: "Atlas Diver", type: "DSV", spec: "Saturation Diving Sys" }
          ].map((asset, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group relative bg-background border border-border p-6 overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full border border-primary/50 flex items-center justify-center">
                  <span className="text-primary font-mono text-xs">A{i+1}</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{asset.name}</h3>
              <p className="text-muted-foreground text-sm font-mono mb-4">{asset.type}</p>
              <div className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-bold uppercase tracking-wider">
                {asset.spec}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
