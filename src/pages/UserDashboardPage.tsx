
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import UserDashboard from "@/components/user/UserDashboard";

const UserDashboardPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50">
        <UserDashboard />
      </main>
      <Footer />
    </div>
  );
};

export default UserDashboardPage;
