import { useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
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
    <section id="contact" className="py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary font-mono tracking-widest uppercase text-sm font-bold">Contact</span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Commence Comms.</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Reach out to our global headquarters for project inquiries, operational support, or partnership opportunities. Our team is on standby 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="bg-background border border-border p-6 flex items-start gap-4 hover:border-primary/40 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <MapPin className="text-primary w-5 h-5" />
              </div>
              <div>
                <h4 className="font-mono text-xs text-primary mb-1 uppercase tracking-widest">Global HQ</h4>
                <p className="text-white font-bold text-lg leading-tight">Belton, TX 76513</p>
              </div>
            </div>

            <div className="bg-background border border-amber-500/30 p-6 flex items-start gap-4 hover:border-amber-400/60 hover:shadow-[0_0_24px_rgba(245,158,11,0.18)] transition-all duration-300 group">
              <div className="w-12 h-12 bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Phone className="text-primary w-5 h-5" />
              </div>
              <div>
                <h4 className="font-mono text-xs text-primary mb-1 uppercase tracking-widest inline-flex items-center gap-1">
                  Operations Desk (24/7)
                  <span className="relative inline-flex ml-1 align-middle">
                    <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
                  </span>
                </h4>
                <a href="tel:+12544102490" className="text-white font-bold text-xl hover:text-primary transition-colors block">
                  +1 (254) 410-2490
                </a>
                <span className="text-amber-400/70 font-mono text-xs uppercase tracking-widest mt-0.5 block group-hover:text-amber-400 transition-colors">
                  Call now →
                </span>
                <p className="text-slate-400 text-sm mt-1">Always available — no hold times.</p>
              </div>
            </div>

            <div className="bg-background border border-border p-6 flex items-start gap-4 hover:border-primary/40 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <Mail className="text-primary w-5 h-5" />
              </div>
              <div>
                <h4 className="font-mono text-xs text-primary mb-1 uppercase tracking-widest">General Inquiries</h4>
                <a href="mailto:robertsbarrybarnes0365@gmail.com" className="text-white font-bold text-base hover:text-primary transition-colors break-all">
                  robertsbarrybarnes0365@gmail.com
                </a>
                <p className="text-muted-foreground text-sm mt-1">Response within 24 hours.</p>
              </div>
            </div>

            <div className="bg-background border border-border p-6 flex items-start gap-4 hover:border-primary/40 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <Clock className="text-primary w-5 h-5" />
              </div>
              <div>
                <h4 className="font-mono text-xs text-primary mb-1 uppercase tracking-widest">Response Commitment</h4>
                <p className="text-white font-bold text-lg">Under 4 Hours</p>
                <p className="text-muted-foreground text-sm mt-1">For all operational and project inquiries.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-3 bg-background border border-border p-8 md:p-10"
          >
            <h3 className="text-2xl font-bold text-white mb-2">Send a Direct Transmission</h3>
            <p className="text-muted-foreground text-sm mb-8">Fill in the form below and our operations team will respond promptly.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Full Name</label>
                  <input
                    required
                    id="name"
                    type="text"
                    placeholder="Your full name"
                    className="w-full bg-card border border-border px-4 py-3 text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Email Address</label>
                  <input
                    required
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    className="w-full bg-card border border-border px-4 py-3 text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="company" className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Company</label>
                  <input
                    id="company"
                    type="text"
                    placeholder="Your company"
                    className="w-full bg-card border border-border px-4 py-3 text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Inquiry Type</label>
                  <select
                    required
                    id="subject"
                    defaultValue=""
                    className="w-full bg-card border border-border px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors text-sm appearance-none"
                  >
                    <option value="" disabled>Select inquiry type</option>
                    <option value="project">Project Inquiry</option>
                    <option value="operations">Operational Support</option>
                    <option value="partnership">Partnership</option>
                    <option value="careers">Careers</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Message</label>
                <textarea
                  required
                  id="message"
                  rows={5}
                  placeholder="Describe your project or inquiry in detail..."
                  className="w-full bg-card border border-border px-4 py-3 text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors resize-none text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 bg-primary text-primary-foreground font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-3 text-sm"
              >
                {isSubmitting ? (
                  <>Transmitting...</>
                ) : (
                  <>Send Message <ArrowRight size={16} /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
