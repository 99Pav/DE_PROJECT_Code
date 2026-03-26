import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import HowItWorks from "@/components/landing/HowItWorks";
import CharityShowcase from "@/components/landing/CharityShowcase";
import PrizeSection from "@/components/landing/PrizeSection";
import PricingSection from "@/components/landing/PricingSection";
import Footer from "@/components/landing/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <HowItWorks />
    <CharityShowcase />
    <PrizeSection />
    <PricingSection />
    <Footer />
  </div>
);

export default Index;
