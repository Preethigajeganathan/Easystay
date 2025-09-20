
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-10 pb-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">EasyStay</h3>
            <p className="text-gray-600 text-sm mb-4">
              Making hotel booking easy, affordable, and hassle-free.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-brand-purple">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-500 hover:text-brand-purple">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-500 hover:text-brand-purple">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/hotels" className="text-gray-600 hover:text-brand-purple">
                  Browse Hotels
                </Link>
              </li>
              <li>
                <Link to="/deals" className="text-gray-600 hover:text-brand-purple">
                  Special Deals
                </Link>
              </li>
              <li>
                <Link to="/rewards" className="text-gray-600 hover:text-brand-purple">
                  Rewards Program
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 hover:text-brand-purple">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/help" className="text-gray-600 hover:text-brand-purple">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-brand-purple">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-600 hover:text-brand-purple">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/cancellation" className="text-gray-600 hover:text-brand-purple">
                  Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* For Business */}
          <div>
            <h3 className="text-lg font-semibold mb-4">For Hotel Owners</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/partner" className="text-gray-600 hover:text-brand-purple">
                  Partner With Us
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-600 hover:text-brand-purple">
                  Owner Dashboard
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-gray-600 hover:text-brand-purple">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/advertise" className="text-gray-600 hover:text-brand-purple">
                  Advertising
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-6 mt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} EasyStay. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="hover:text-brand-purple">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-brand-purple">
                Terms of Service
              </Link>
              <Link to="/cookie" className="hover:text-brand-purple">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
