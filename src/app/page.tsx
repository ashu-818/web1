import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { VideoPortfolio } from "@/components/VideoPortfolio";
import { BrandCampaigns } from "@/components/BrandCampaigns";
import { Services } from "@/components/Services";
import { Pricing } from "@/components/Pricing";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ErrorBoundary } from "@/components/ErrorBoundary";

export default function Home() {
  return (
    <ErrorBoundary>
      <div className="relative bg-black text-white overflow-x-hidden">
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <VideoPortfolio />
          <BrandCampaigns />
          <Services />
          <Pricing />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
