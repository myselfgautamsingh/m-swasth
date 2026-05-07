import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhoWeAre from "@/components/WhoWeAre";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import EmpoweringHealth from "@/components/EmpoweringHealth";
import Leaders from "@/components/Leaders";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <WhoWeAre />
        <Services />
        <Testimonials />
        <EmpoweringHealth />
        <Leaders />
        <FAQ />
        <Contact />
      </main>
      <Footer showAllLinks />
    </>
  );
}
