import { motion } from "framer-motion";

const team = [
  {
    name: "Roberts Barry Barnes",
    title: "CEO & Founder",
    bio: "25+ years commanding deepwater drilling campaigns across the North Sea, Gulf of Mexico, and West Africa. Roberts founded RDdeepseaoffshore Engineering with a single mandate: operational excellence with zero compromise.",
    initials: "RB",
  },
  {
    name: "Dr. Siobhan Maguire",
    title: "Chief Subsea Engineer",
    bio: "PhD in Ocean Engineering from Heriot-Watt University. Siobhan leads all subsea infrastructure design and installation projects, with a portfolio spanning 40+ deepwater tiebacks worldwide.",
    initials: "SM",
  },
  {
    name: "Aleksei Voronov",
    title: "VP of Offshore Operations",
    bio: "Former Norwegian offshore drilling superintendent with 18 years of DP operations experience. Aleksei oversees all active campaigns, ensuring procedural discipline from surface to seabed.",
    initials: "AV",
  },
  {
    name: "Michelle Tianna",
    title: "Head of HSE",
    bio: "NEBOSH Chartered Safety Practitioner with a decade of experience implementing global HSE management systems. Under Michelle's leadership, RDdeepseaoffshore has maintained a perfect LTI record since 2021.",
    initials: "MT",
  },
  {
    name: "Tom Acheampong",
    title: "Lead ROV Supervisor",
    bio: "Certified ROV Pilot-Technician with extensive experience operating work-class systems at depths exceeding 3,000m. Tom manages our subsea robotics division and ROV fleet maintenance program.",
    initials: "TA",
  },
  {
    name: "Ingrid Halvorsen",
    title: "Director of Training",
    bio: "A certified well-control instructor and Human Factors specialist. Ingrid designs and delivers our world-class competency programs, partnering with top simulation training centres globally.",
    initials: "IH",
  },
];

export function Team() {
  return (
    <section id="team" className="py-24 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary font-mono tracking-widest uppercase text-sm font-bold">Leadership</span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Team.</h2>
          <p className="text-muted-foreground text-lg">
            The people behind every safe, successful deployment. Veterans of the world's most demanding offshore environments, united by a common standard of excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card border border-border p-8 hover:border-primary/40 transition-colors relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="45" stroke="white" strokeWidth="1.5" fill="none" />
                  <line x1="0" y1="50" x2="100" y2="50" stroke="white" strokeWidth="1" />
                  <line x1="50" y1="0" x2="50" y2="100" stroke="white" strokeWidth="1" />
                </svg>
              </div>

              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                  <span className="text-primary font-black text-lg font-mono">{member.initials}</span>
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg leading-tight group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-primary font-mono text-xs uppercase tracking-widest mt-0.5">
                    {member.title}
                  </p>
                </div>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>

              <div className="mt-6 h-px w-full bg-border group-hover:bg-primary/30 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
