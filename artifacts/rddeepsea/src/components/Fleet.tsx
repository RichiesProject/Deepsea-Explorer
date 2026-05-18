import { motion } from "framer-motion";

const assets = [
  {
    name: "Deep Explorer I",
    type: "7th Gen Drillship",
    spec: "12,000ft Water Depth",
    image: "/images/fleet-drillship.png",
    description: "State-of-the-art ultra-deepwater drillship with dual BOP and advanced well control systems.",
  },
  {
    name: "Ocean Titan",
    type: "Semi-Submersible",
    spec: "10,000ft Water Depth",
    image: "/images/fleet-semi-sub.png",
    description: "Column-stabilized semi-submersible platform delivering maximum stability in harsh environments.",
  },
  {
    name: "Subsea Vanguard",
    type: "Heavy Lift / Pipelay",
    spec: "4,000t Crane Capacity",
    image: "/images/fleet-heavy-lift.png",
    description: "Dedicated heavy construction and pipelay vessel for SURF installation in challenging seabeds.",
  },
  {
    name: "ROV Centurion",
    type: "Work-Class ROV",
    spec: "150HP / 4,000m Depth",
    image: "/images/fleet-rov.png",
    description: "High-power work-class remotely operated vehicle for deep subsea inspection and intervention.",
  },
  {
    name: "Marine Supporter",
    type: "PSV",
    spec: "DP2 Station Keeping",
    image: "/images/fleet-psv.png",
    description: "Platform supply vessel with DP2 capability for continuous offshore logistics and cargo operations.",
  },
  {
    name: "Atlas Diver",
    type: "DSV",
    spec: "Saturation Diving Sys",
    image: "/images/fleet-dsv.png",
    description: "Diving support vessel equipped with a fully integrated saturation diving system for deep inspection and repair.",
  },
];

export function Fleet() {
  return (
    <section id="fleet" className="py-24 bg-card border-y border-border">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary font-mono tracking-widest uppercase text-sm font-bold">Our Assets</span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Iron &amp; Steel.</h2>
          <p className="text-muted-foreground text-lg">
            A formidable fleet of specialized offshore assets, ready to deploy to the world's most demanding deepwater basins.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {assets.map((asset, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-background border border-border overflow-hidden hover:border-primary/40 transition-colors"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={asset.image}
                  alt={asset.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute top-3 right-3 bg-background/80 backdrop-blur border border-border px-2 py-1">
                  <span className="text-primary font-mono text-xs font-bold uppercase">A{i + 1}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                  {asset.name}
                </h3>
                <p className="text-muted-foreground text-sm font-mono mb-3">{asset.type}</p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{asset.description}</p>
                <div className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-bold uppercase tracking-wider">
                  {asset.spec}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
