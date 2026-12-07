import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Pricing } from "@/components/pricing";
import { Process } from "@/components/process";
import { Projects } from "@/components/projects";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Services } from "@/components/services";
import { Team } from "@/components/team";

export default function Home() {
  return (
    <>
      <div
        aria-hidden="true"
        className="progress fixed inset-x-0 top-0 z-50 h-1 bg-stone"
      />
      <div className="always-dark bg-linear-to-br from-ink to-graphite text-white">
        <Header />
        <Hero />
      </div>
      <main>
        <Services />
        <Process />
        <Projects />
        <Pricing />
        <About />
        <Team />
        <Contact />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
