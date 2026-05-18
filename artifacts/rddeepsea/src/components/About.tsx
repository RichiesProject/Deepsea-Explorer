import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-primary"></div>
              <span className="text-primary font-mono tracking-widest uppercase text-sm font-bold">Who We Are</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Built for the Abyss.</h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              RDdeepseaoffshore Engineering is a premier deep-sea and offshore engineering firm. We operate at the absolute frontier of energy exploration and subsea infrastructure, delivering unparalleled technical execution where the margin for error is zero.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Our culture is forged in steel and saltwater. We combine cutting-edge technology with rigorous operational discipline to tackle the world's most complex marine challenges. But behind every successful deployment is our greatest asset: our people.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-4xl font-bold text-white mb-2">25+</h4>
                <p className="text-sm text-muted-foreground uppercase tracking-wider font-bold">Years Experience</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-white mb-2">Zero</h4>
                <p className="text-sm text-muted-foreground uppercase tracking-wider font-bold">Compromise on Safety</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4"></div>
            <img 
              src="/images/team-crew.png" 
              alt="RDdeepseaoffshore Crew" 
              className="relative z-10 w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-0 left-0 bg-primary text-primary-foreground p-6 z-20 translate-y-6 -translate-x-6 hidden md:block">
              <p className="font-bold text-xl">Elite crews.</p>
              <p className="font-mono text-sm opacity-90">Unmatched execution.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
