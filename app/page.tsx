import { ConverterCard } from "@/components/converter-card";
import { Footer } from "@/components/footer";
import { HeroLazy } from "@/components/hero-lazy";
import { InfoSection } from "@/components/info-section";
import { InsightsSection } from "@/components/insights-section";
import { LiveCounter } from "@/components/live-counter";
import { Navbar } from "@/components/navbar";
import { PageBackground } from "@/components/page-background";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden pb-4">
      <PageBackground />

      <Navbar />
      <HeroLazy />
      <LiveCounter />
      <ConverterCard />
      <InsightsSection />
      <InfoSection />
      <Footer />
    </main>
  );
}
