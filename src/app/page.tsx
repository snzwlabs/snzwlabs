import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { SocialProof } from "@/components/SocialProof";
import { Process } from "@/components/Process";
import { WhyUs } from "@/components/WhyUs";
import { Pricing } from "@/components/Pricing";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Services />
        <SocialProof />
        <Process />
        <WhyUs />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
