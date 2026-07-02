import SiteHeader from "@/components/site/SiteHeader";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Services from "@/components/site/Services";
import HowItWorks from "@/components/site/HowItWorks";
import Contact from "@/components/site/Contact";
import SiteFooter from "@/components/site/SiteFooter";
import MobileTabBar from "@/components/site/MobileTabBar";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <About />
        <Services />
        <HowItWorks />
        <Contact />
      </main>
      <SiteFooter />
      <MobileTabBar />
    </>
  );
}
