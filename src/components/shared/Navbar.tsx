
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, LogOut, Menu, User } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isOwner, setIsOwner] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Check if user is logged in on component mount
    const user = localStorage.getItem("user");
    if (user) {
      const parsedUser = JSON.parse(user);
      if (parsedUser.isLoggedIn) {
        setIsLoggedIn(true);
        setUserEmail(parsedUser.email);
        setIsOwner(parsedUser.isOwner || false);
        setIsAdmin(parsedUser.isAdmin || false);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUserEmail(null);
    setIsOwner(false);
    setIsAdmin(false);
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out",
    });
    navigate("/");
    setMobileMenuOpen(false);
  };

  // Used to close the mobile menu on navigation
  const handleMobileNavigate = (href: string) => {
    setMobileMenuOpen(false);
    navigate(href);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm py-4">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo + Mobile menu button */}
        <div className="flex items-center space-x-2">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-brand-purple">
              Easy<span className="text-gray-900">Stay</span>
            </span>
          </Link>
          {/* Mobile menu button */}
          <button
            className="md:hidden ml-1 flex items-center justify-center p-2 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-purple"
            aria-label="Open main menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            <Menu className="h-6 w-6 text-brand-purple" />
          </button>
        </div>

        {/* Desktop Search bar */}
        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 flex-1 max-w-md mx-6">
          <Search className="h-5 w-5 text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search hotels, destinations..."
            className="bg-transparent border-none outline-none w-full text-sm"
          />
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/hotels" className="text-gray-700 hover:text-brand-purple">
            Browse Hotels
          </Link>
          <Link to="/deals" className="text-gray-700 hover:text-brand-purple">
            Deals
          </Link>
          {isLoggedIn ? (
            <>
              {isAdmin ? (
                <Link to="/admin-dashboard" className="text-gray-700 hover:text-brand-purple">
                  Admin Dashboard
                </Link>
              ) : isOwner ? (
                <Link to="/dashboard" className="text-gray-700 hover:text-brand-purple">
                  Owner Dashboard
                </Link>
              ) : (
                <Link to="/user-dashboard" className="text-gray-700 hover:text-brand-purple">
                  My Bookings
                </Link>
              )}
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  className="rounded-full h-10 w-10 p-0 overflow-hidden"
                  onClick={() => navigate(isAdmin ? "/admin-dashboard" : isOwner ? "/dashboard" : "/user-dashboard")}
                >
                  <div className="bg-brand-purple text-white rounded-full h-full w-full flex items-center justify-center">
                    <span className="text-sm font-semibold">
                      {userEmail ? userEmail.slice(0, 2).toUpperCase() : "U"}
                    </span>
                  </div>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleLogout}
                  title="Log out"
                >
                  <LogOut className="h-5 w-5" />
                </Button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" className="text-gray-700">
                  Log in
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="default" className="bg-brand-purple hover:bg-brand-purple-dark">
                  Sign up
                </Button>
              </Link>
              <Link to="/owner-login" className="text-gray-700 hover:text-brand-purple">
                Hotel Owners
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-300 bg-black/50 ${mobileMenuOpen ? 'block' : 'hidden'}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Side Menu */}
      <div className={`fixed top-0 left-0 z-[70] h-full w-4/5 max-w-xs bg-white shadow-lg transform transition-transform duration-300 ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex flex-col px-6 pt-6 pb-4 h-full">
          {/* Close button */}
          <button className="ml-auto mb-2 text-gray-500" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)}>
            <span className="text-2xl">&times;</span>
          </button>

          {/* Search bar on mobile */}
          <div className="flex items-center bg-gray-100 rounded-full px-3 py-2 mb-4">
            <Search className="h-5 w-5 text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search hotels, destinations..."
              className="bg-transparent border-none outline-none w-full text-sm"
            />
          </div>

          {/* Nav links */}
          <nav className="flex-1 flex flex-col gap-2">
            <Button
              variant="ghost"
              className="justify-start w-full px-2 text-lg text-gray-700"
              onClick={() => handleMobileNavigate('/hotels')}
            >
              Browse Hotels
            </Button>
            <Button
              variant="ghost"
              className="justify-start w-full px-2 text-lg text-gray-700"
              onClick={() => handleMobileNavigate('/deals')}
            >
              Deals
            </Button>

            {isLoggedIn ? (
              <>
                {isAdmin ? (
                  <Button
                    variant="ghost"
                    className="justify-start w-full px-2 text-lg text-gray-700"
                    onClick={() => handleMobileNavigate('/admin-dashboard')}
                  >
                    Admin Dashboard
                  </Button>
                ) : isOwner ? (
                  <Button
                    variant="ghost"
                    className="justify-start w-full px-2 text-lg text-gray-700"
                    onClick={() => handleMobileNavigate('/dashboard')}
                  >
                    Owner Dashboard
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    className="justify-start w-full px-2 text-lg text-gray-700"
                    onClick={() => handleMobileNavigate('/user-dashboard')}
                  >
                    My Bookings
                  </Button>
                )}

                {/* Profile and logout */}
                <div className="flex items-center gap-2 my-3">
                  <div className="bg-brand-purple text-white rounded-full h-9 w-9 flex items-center justify-center">
                    <span className="text-base font-semibold">
                      {userEmail ? userEmail.slice(0, 2).toUpperCase() : "U"}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleLogout}
                    title="Log out"
                  >
                    <LogOut className="h-5 w-5 text-brand-purple" />
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  className="justify-start w-full px-2 text-lg text-gray-700"
                  onClick={() => handleMobileNavigate('/login')}
                >
                  Log in
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start w-full px-2 text-lg text-brand-purple font-semibold"
                  onClick={() => handleMobileNavigate('/signup')}
                >
                  Sign up
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start w-full px-2 text-lg text-gray-700"
                  onClick={() => handleMobileNavigate('/owner-login')}
                >
                  Hotel Owners
                </Button>
              </>
            )}
          </nav>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
