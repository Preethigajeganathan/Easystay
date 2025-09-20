
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import HotelDetail from "@/components/hotels/HotelDetail";
import ChatBot from "@/components/shared/ChatBot";

const HotelDetailPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50">
        <HotelDetail />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
};

export default HotelDetailPage;
