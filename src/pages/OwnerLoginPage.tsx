
import { Link } from "react-router-dom";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import OwnerLoginForm from "@/components/auth/OwnerLoginForm";

const OwnerLoginPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <OwnerLoginForm />
            
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600">
                For travelers:{" "}
                <Link to="/login" className="text-brand-purple hover:underline font-semibold">
                  Login to your traveler account
                </Link>
              </p>
              <p className="text-sm text-gray-600 mt-4">
                Don't have an owner account?{" "}
                <Link to="/register-hotel" className="text-brand-purple hover:underline font-semibold">
                  Register your property
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OwnerLoginPage;
