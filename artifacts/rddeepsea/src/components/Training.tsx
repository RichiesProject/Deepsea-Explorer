import { motion } from "framer-motion";

export function Training() {
  return (
    <section id="training" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <div className="relative">
              <img 
                src="/images/training-development.png" 
                alt="Simulation Training Room" 
                className="w-full h-auto object-cover border border-border/30 shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 border border-primary/20 -z-10 hidden md:block"></div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 flex flex-col justify-center"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-primary"></div>
              <span className="text-primary font-mono tracking-widest uppercase text-sm font-bold">Training & Development</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Investing in Excellence.</h2>
            
            <div className="prose prose-invert prose-lg text-muted-foreground">
              <p>
                To achieve our goals, we attract and retain the very best people, with a commitment to investing in your development.
              </p>
              <p>
                Our modern technical training includes live simulation training on bespoke rig simulators, world leading well control training including Human Factors, theoretical and technical training, leadership development, decision making, and communication.
              </p>
            </div>
            
            <div className="mt-10">
              <a href="#careers" className="inline-flex h-12 items-center justify-center px-8 text-sm font-bold border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors uppercase tracking-wider">
                Explore Careers
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
