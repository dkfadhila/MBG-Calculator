import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PageBackground } from "@/components/page-background";
import { PriceForecast } from "@/components/price-forecast";

export default function PricePage() {
  return (
    <main className="relative min-h-screen overflow-hidden pb-4">
      <PageBackground />
      <Navbar />
      <PriceForecast />
      <Footer />
    </main>
  );
}
