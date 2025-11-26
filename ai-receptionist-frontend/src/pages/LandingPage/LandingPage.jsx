import HeroSection from "./sections/HeroSection";
import WhyAISection from "./sections/WhyAISection";
import PricingSection from "./sections/PricingSection";
import IntegrationsSection from "./sections/IntegrationsSection";
import VerticalsSection from "./sections/VerticalsSection";


console.log("🏁 LandingPage loaded");
const LandingPage = () => {
    console.log("📞 Rendering ContactPage");
  return (
    <>
       <HeroSection />
      <WhyAISection />
      <PricingSection />
    
      <IntegrationsSection />
      <VerticalsSection />
    
    </>
    
  );
};

export default LandingPage;
