
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Search } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import HotelFilters from "@/components/hotels/HotelFilters";
import HotelsList from "@/components/hotels/HotelsList";

const HotelsPage = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  
  const initialFilters = {
    location: queryParams.get("location") || "",
    guests: queryParams.get("guests") ? parseInt(queryParams.get("guests")!) : undefined,
    checkIn: queryParams.get("checkIn") ? new Date(queryParams.get("checkIn")!) : undefined,
    checkOut: queryParams.get("checkOut") ? new Date(queryParams.get("checkOut")!) : undefined,
    priceRange: [1000, 20000], // Price range in INR
    ratings: [],
    propertyTypes: [],
    amenities: []
  };

  const [filters, setFilters] = useState(initialFilters);
  const [searchTerm, setSearchTerm] = useState(initialFilters.location || "");

  useEffect(() => {
    // Update filters when URL params change
    console.log("URL params changed:", queryParams.toString());
    
    const newLocation = queryParams.get("location") || filters.location;
    const newGuests = queryParams.get("guests") ? parseInt(queryParams.get("guests")!) : filters.guests;
    const newCheckIn = queryParams.get("checkIn") ? new Date(queryParams.get("checkIn")!) : filters.checkIn;
    const newCheckOut = queryParams.get("checkOut") ? new Date(queryParams.get("checkOut")!) : filters.checkOut;
    
    setFilters({
      ...filters,
      location: newLocation,
      guests: newGuests,
      checkIn: newCheckIn,
      checkOut: newCheckOut,
    });
    
    if (queryParams.get("location")) {
      setSearchTerm(queryParams.get("location")!);
    }
  }, [location.search]);

  const handleFilterChange = (newFilters: any) => {
    console.log("Filter changed:", newFilters);
    setFilters({...filters, ...newFilters});
  };

  const handleSearch = (term: string) => {
    console.log("Search triggered with term:", term);
    setSearchTerm(term);
    setFilters({...filters, location: term});
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="bg-gray-50 py-8">
          <div className="container mx-auto px-4">
            <div className="mb-6">
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchTerm)}
                  placeholder="Search hotel name or destination"
                  className="w-full p-3 pl-10 border border-gray-300 rounded-lg shadow-sm focus:ring-brand-purple focus:border-brand-purple"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <button 
                    onClick={() => handleSearch(searchTerm)}
                    className="bg-brand-purple hover:bg-brand-purple-dark text-white p-2 rounded-md"
                  >
                    <Search className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8">
              {/* Sidebar Filters */}
              <div className="w-full md:w-1/4">
                <HotelFilters 
                  onFilterChange={handleFilterChange} 
                  initialFilters={filters}
                />
              </div>
              
              {/* Main Content */}
              <div className="w-full md:w-3/4">
                <HotelsList 
                  filters={filters} 
                  searchTerm={searchTerm}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HotelsPage;
