import { motion } from "framer-motion";

export function Operations() {
  return (
    <section id="operations" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 relative"
          >
            <div className="absolute inset-0 bg-secondary translate-x--4 translate-y-4 -z-10"></div>
            <img 
              src="/images/team-operations.png" 
              alt="Active Drill Floor Operations" 
              className="relative z-10 w-full h-auto object-cover border border-border/50"
            />
            {/* Tech overlay details */}
            <div className="absolute top-4 left-4 z-20 bg-background/80 backdrop-blur border border-border p-3 font-mono text-xs text-primary hidden sm:block">
              SYS_STATUS: NOMINAL<br/>
              DEPTH: 3,450M<br/>
              PRS: 5,200 PSI
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-primary"></div>
              <span className="text-primary font-mono tracking-widest uppercase text-sm font-bold">Active Operations</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Commanding the Drill Floor.</h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Our active offshore project management integrates real-time data, rigorous procedural execution, and seasoned expertise. When we are on the drill floor, we control the variables.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "24/7 Real-time remote operations monitoring",
                "Integrated well-control management systems",
                "Dynamic positioning & station-keeping excellence",
                "Harsh environment operational readiness"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                  <span className="text-white">{item}</span>
                </li>
              ))}
            </ul>
            
            <div className="p-6 border border-border bg-card/50 backdrop-blur">
              <p className="italic text-muted-foreground">
                "In deepwater operations, you don't rise to the occasion. You sink to the level of your training and procedural discipline."
              </p>
              <p className="mt-4 font-bold text-white">— VP of Offshore Operations</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
