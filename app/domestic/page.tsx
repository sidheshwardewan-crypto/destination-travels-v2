import DomesticHero from "@/components/domestic/Hero";
import DestinationGrid from "@/components/domestic/DestinationGrid";
import PackageGrid from "@/components/domestic/PackageGrid";
import WhyChoose from "@/components/domestic/WhyChoose";
import DomesticFAQ from "@/components/domestic/FAQ";
import DomesticCTA from "@/components/domestic/CTA";

export default function DomesticPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <DomesticHero />

      <DestinationGrid />

      <PackageGrid />

      <WhyChoose />

      <DomesticFAQ />

      <DomesticCTA />
    </main>
  );
}