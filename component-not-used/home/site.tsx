import Motion from "./motion";
import Header from "./header";
import Hero from "./hero";
import Clients from "./clients";
import About from "./about";
import Services from "./services";
import Technology from "./technology";
import Why from "./why";
import Industries from "./industries";
import Process from "./process";
import Cases from "./cases";
import Estimator from "./estimator";
import Pricing from "./pricing";
import Testimonials from "./testimonials";
import FAQ from "./faq";
import Blog from "./blog";
import CTA from "./cta";
import Footer from "./footer";

export default function TexvianHome() {
  return (
    <> 
      <Motion />
      <Header />
      <main>
        <Hero />
        <Clients />
        <About />
        <Services />
        <Technology />
        <Why />
        <Industries />
        <Process />
        <Cases />
        <Estimator />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Blog />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
