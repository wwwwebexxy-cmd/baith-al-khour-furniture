import Hero from "../components/Hero";
import About from "../components/About";
import ServiceCarousel from "../components/ServiceCarousel";
import StickyFeatures from "../components/StickyFeatures";
import Contact from "../components/Contact";
import ScrollMarquee from "../components/ScrollMarquee";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      
      {/* Scroll Marquee Section */}
      <ScrollMarquee />
      
      <ServiceCarousel />
      
      <StickyFeatures />
      
      <Contact />
    </main>
  );
}

