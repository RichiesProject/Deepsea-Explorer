import { motion } from "framer-motion";

export function Safety() {
  return (
    <section id="safety" className="py-24 bg-card relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-primary"></div>
              <span className="text-primary font-mono tracking-widest uppercase text-sm font-bold">HSE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our License to Operate.</h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Safety is not a metric; it is our fundamental license to operate. In environments where the ocean's pressure is unforgiving, our Health, Safety, and Environment (HSE) protocols are absolute.
            </p>
            
            <div className="space-y-8 mt-10">
              <div>
                <h4 className="text-xl font-bold text-white mb-2 flex items-center gap-3">
                  <span className="text-primary font-mono">01</span> Stop Work Authority
                </h4>
                <p className="text-muted-foreground">Every individual, regardless of rank, holds the unconditional authority and obligation to stop operations if safety is compromised.</p>
              </div>
              <div className="h-px w-full bg-border"></div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2 flex items-center gap-3">
                  <span className="text-primary font-mono">02</span> Behavioral Safety
                </h4>
                <p className="text-muted-foreground">We focus on human factors, ensuring situational awareness and proactive hazard identification are ingrained in our daily routines.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px]"
          >
            <img 
              src="/images/safety-gloves.png" 
              alt="Offshore safety gloves" 
              className="w-full h-full object-cover rounded-sm"
            />
            {/* Stats Overlay */}
            <div className="absolute bottom-8 right-8 bg-background p-6 border-l-4 border-primary shadow-2xl">
              <div className="space-y-4">
                <div>
                  <div className="text-3xl font-black text-white">0.00</div>
                  <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Lost Time Incidents (YTD)</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-white">100%</div>
                  <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">HSE Compliance</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
