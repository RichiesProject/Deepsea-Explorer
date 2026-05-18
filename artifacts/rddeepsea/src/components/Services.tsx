import { motion } from "framer-motion";
import { Anchor, Waves, Settings2, ShieldCheck, Ship } from "lucide-react";

const services = [
  {
    title: "Deepwater Drilling",
    description: "Ultra-deepwater drilling operations utilizing advanced 6th and 7th generation drillships and semi-submersibles.",
    icon: <Anchor className="w-10 h-10 mb-4 text-primary" />,
  },
  {
    title: "Subsea Engineering",
    description: "Design, installation, and maintenance of complex subsea infrastructure, manifolds, and tie-backs.",
    icon: <Settings2 className="w-10 h-10 mb-4 text-primary" />,
  },
  {
    title: "Pipeline Installation",
    description: "Precision SURF (Subsea Umbilicals, Risers, and Flowlines) installation in challenging seabed topographies.",
    icon: <Waves className="w-10 h-10 mb-4 text-primary" />,
  },
  {
    title: "Well Intervention",
    description: "Light and heavy well intervention services to maximize asset lifecycle and production efficiency.",
    icon: <ShieldCheck className="w-10 h-10 mb-4 text-primary" />,
  },
  {
    title: "Marine Support",
    description: "Comprehensive offshore logistics, heavy lift, and ROV support vessels for continuous operations.",
    icon: <Ship className="w-10 h-10 mb-4 text-primary" />,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary"></div>
            <span className="text-primary font-mono tracking-widest uppercase text-sm font-bold">Capabilities</span>
            <div className="h-px w-8 bg-primary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Engineering the Impossible.</h2>
          <p className="text-muted-foreground text-lg">
            We provide full-lifecycle offshore engineering solutions, executing with precision in the harshest marine environments on the planet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border p-8 hover:border-primary/50 transition-colors group"
            >
              {service.icon}
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-primary p-8 flex flex-col justify-center items-start"
          >
            <h3 className="text-2xl font-bold mb-4 text-primary-foreground">Ready for your next project?</h3>
            <a href="#contact" className="inline-flex items-center text-primary-foreground font-bold uppercase tracking-wider hover:opacity-80">
              Discuss Requirements &rarr;
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
