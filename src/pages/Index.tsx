
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import HeroSection from "@/components/home/HeroSection";
import FeaturedHotels from "@/components/home/FeaturedHotels";
import SpecialDeals from "@/components/home/SpecialDeals";
import AppFeatures from "@/components/home/AppFeatures";
import ChatBot from "@/components/shared/ChatBot";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <FeaturedHotels />
        <SpecialDeals />
        <AppFeatures />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
};

export default Index;
