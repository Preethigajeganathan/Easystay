
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import OwnerDashboard from "@/components/owner/OwnerDashboard";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const OwnerDashboardPage = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Additional check to ensure only owners can access this page
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/owner-login");
      return;
    }
    
    const parsedUser = JSON.parse(user);
    if (!parsedUser.isLoggedIn || !parsedUser.isOwner) {
      navigate("/owner-login");
    }
  }, [navigate]);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50">
        <OwnerDashboard />
      </main>
      <Footer />
    </div>
  );
};

export default OwnerDashboardPage;
