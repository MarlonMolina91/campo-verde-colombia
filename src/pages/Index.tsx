import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MilkPricesBanner from "@/components/MilkPricesBanner";
import HowItWorks from "@/components/HowItWorks";
import FeaturedProducts from "@/components/FeaturedProducts";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <MilkPricesBanner />
      <HowItWorks />
      <FeaturedProducts />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
