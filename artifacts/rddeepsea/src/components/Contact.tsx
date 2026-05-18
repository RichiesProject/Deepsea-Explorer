import { useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Received",
        description: "Our operations team will be in touch shortly.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-primary"></div>
              <span className="text-primary font-mono tracking-widest uppercase text-sm font-bold">Contact</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Commence Comms.</h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Reach out to our global headquarters for project inquiries, operational support, or partnership opportunities.
            </p>

            <div className="space-y-6">
              <div>
                <h4 className="font-mono text-sm text-primary mb-1 uppercase">Global HQ</h4>
                <p className="text-white text-lg font-bold">Aberdeen, Scotland</p>
                <p className="text-muted-foreground">100 Offshore Way, AB10 1XX</p>
              </div>
              <div>
                <h4 className="font-mono text-sm text-primary mb-1 uppercase">Operations Desk (24/7)</h4>
                <p className="text-white text-lg font-bold">+44 (0) 1224 555 000</p>
              </div>
              <div>
                <h4 className="font-mono text-sm text-primary mb-1 uppercase">General Inquiries</h4>
                <p className="text-white text-lg font-bold">ops@rddeepseaoffshore.com</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-background border border-border p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Name</label>
                  <input required id="name" type="text" className="w-full bg-card border border-border px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Email</label>
                  <input required id="email" type="email" className="w-full bg-card border border-border px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Subject</label>
                <input required id="subject" type="text" className="w-full bg-card border border-border px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Message</label>
                <textarea required id="message" rows={5} className="w-full bg-card border border-border px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full h-14 bg-primary text-primary-foreground font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? "Transmitting..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
