import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Operations } from "@/components/Operations";
import { Safety } from "@/components/Safety";
import { Training } from "@/components/Training";
import { Fleet } from "@/components/Fleet";
import { Gallery } from "@/components/Gallery";
import { Team } from "@/components/Team";
import { Careers } from "@/components/Careers";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Operations />
      <Safety />
      <Training />
      <Fleet />
      <Gallery />
      <Team />
      <Careers />
      <Contact />
      <Footer />
    </main>
  );
}
