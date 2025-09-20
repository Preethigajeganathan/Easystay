
import { Link } from "react-router-dom";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import LoginForm from "@/components/auth/LoginForm";

const LoginPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <LoginForm />
            
            <div className="mt-8 text-center space-y-3">
              <p className="text-sm text-gray-600">
                For hotel owners:{" "}
                <Link to="/owner-login" className="text-brand-purple hover:underline font-semibold">
                  Login to your owner account
                </Link>
              </p>
              
              <p className="text-sm text-gray-600">
                Admin access:{" "}
                <Link to="/admin-dashboard" className="text-brand-purple hover:underline font-semibold">
                  Go to admin dashboard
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

export default LoginPage;
