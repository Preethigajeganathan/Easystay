
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import AdminDashboard from "@/components/admin/AdminDashboard";

const AdminDashboardPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50">
        <AdminDashboard />
      </main>
      <Footer />
    </div>
  );
};

export default AdminDashboardPage;
