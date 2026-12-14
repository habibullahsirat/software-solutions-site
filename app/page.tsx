import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Technologies from "@/components/sections/Technologies";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Industries from "@/components/sections/Industries";
import Process from "@/components/sections/Process";
import Projects from "@/components/sections/Projects";
import EstimateCalculator from "@/components/sections/EstimateCalculator";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import Blog from "@/components/sections/Blog";
import CtaBanner from "@/components/sections/CtaBanner";

export default function Home() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <About />
        <Services />
        <Technologies />
        <WhyChooseUs />
        <Industries />
        <Process />
        <Projects />
        <EstimateCalculator />
        <Pricing />
        <Testimonials />
        <Faq />
        <Blog />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
