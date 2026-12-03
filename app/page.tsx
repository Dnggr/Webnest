import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Pricing } from "@/components/pricing";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { Team } from "@/components/team";

export default function Home() {
  return (
    <>
      <div className="bg-linear-to-br from-ink to-graphite text-white">
        <Header />
        <Hero />
      </div>
      <main>
        <Services />
        <Process />
        <Pricing />
        <About />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
