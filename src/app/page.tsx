import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import PartnersSection from '@/components/PartnersSection';
import WhyDootSection from '@/components/WhyDootSection';
import ShareScanSection from '@/components/ShareScanSection';
import AiNotetakerSection from '@/components/AiNotetakerSection';
import AskAiSection from '@/components/AskAiSection';
import FeaturesExplorerSection from '@/components/FeaturesExplorerSection';
import TimelineSection from '@/components/TimelineSection';
import PricingAndTrustSection from '@/components/PricingAndTrustSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <div className="hero-scroll-stage">
          <HeroSection />
          <WhyDootSection />
        </div>
        <ShareScanSection />
        <div className="ai-scroll-stage">
          <AiNotetakerSection />
          <AskAiSection />
        </div>
        <FeaturesExplorerSection />
        <PartnersSection />
        <TimelineSection />
        <PricingAndTrustSection />
      </main>
      <Footer />
    </>
  );
}
