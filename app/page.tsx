import About from "@/components/About";
import Contact from "@/components/Contact";
import FeaturedProperties from "@/components/FeaturedProperties";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import PropertyTypes from "@/components/PropertyTypes";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#16233b]">
      <Hero />
      <ScrollToTop />
      <FeaturedProperties />
      <PropertyTypes />
      <About />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}