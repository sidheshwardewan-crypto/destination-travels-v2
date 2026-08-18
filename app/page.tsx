import Hero from "@/components/Hero";
import DestinationCards from "@/components/DestinationCards";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedPackages from "@/components/FeaturedPackages";
import TravelStyles from "@/components/TravelStyles";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <Hero />

      <section className="relative bg-white">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-50/70 to-transparent" />

        <div className="relative">
          <DestinationCards />
        </div>
      </section>

      <section className="bg-[#fffaf0]">
        <WhyChooseUs />
      </section>

      <section className="bg-white">
        <FeaturedPackages />
      </section>

      <section className="bg-[#071329]">
        <TravelStyles />
      </section>

      <section className="bg-[#fffaf0]">
        <Testimonials />
      </section>

      <section className="bg-white">
        <Gallery />
      </section>

      <Footer />

      <FloatingWhatsApp />
    </main>
  );
}