import { useState, useEffect } from "react";
import { Grid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import HotelCard, { HotelProps } from "./HotelCard";
import { toast } from "sonner";

// Mock hotel data for the listing
const mockHotels: HotelProps[] = [
  {
    id: 1,
    name: "Grand Chennai Resort",
    location: "Chennai, Tamil Nadu",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    rating: 4.8,
    reviewCount: 1024,
    price: 12999,
    category: "luxury",
    discount: 15,
    amenities: ["Free WiFi", "Swimming Pool", "Spa"]
  },
  {
    id: 2,
    name: "Mahabalipuram Beach Resort",
    location: "Mahabalipuram, Tamil Nadu",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1480&q=80",
    rating: 4.9,
    reviewCount: 846,
    price: 15999,
    category: "luxury",
    discount: 0,
    amenities: ["Free WiFi", "Private Beach", "Restaurant"]
  },
  {
    id: 3,
    name: "Coimbatore Business Suites",
    location: "Coimbatore, Tamil Nadu",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    rating: 4.6,
    reviewCount: 532,
    price: 8999,
    category: "standard",
    discount: 8,
    amenities: ["Free WiFi", "Fitness Center", "Business Center"]
  },
  {
    id: 4,
    name: "Ooty Mountain Retreat",
    location: "Ooty, Tamil Nadu",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    rating: 4.7,
    reviewCount: 728,
    price: 9999,
    category: "luxury",
    discount: 0,
    amenities: ["Free WiFi", "Spa", "Restaurant"]
  },
  {
    id: 5,
    name: "Kodaikanal Hilltop Resort",
    location: "Kodaikanal, Tamil Nadu",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    rating: 4.5,
    reviewCount: 612,
    price: 7999,
    category: "standard",
    discount: 12,
    amenities: ["Free WiFi", "Swimming Pool", "Mountain View"]
  },
  {
    id: 6,
    name: "Madurai Heritage Hotel",
    location: "Madurai, Tamil Nadu",
    image: "https://images.unsplash.com/photo-1520547069865-da5b39968a9d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    rating: 4.3,
    reviewCount: 421,
    price: 5999,
    category: "budget",
    discount: 0,
    amenities: ["Free WiFi", "Restaurant", "Temple View"]
  },
  {
    id: 7,
    name: "Rameshwaram Seaside Resort",
    location: "Rameshwaram, Tamil Nadu",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    rating: 4.8,
    reviewCount: 952,
    price: 11999,
    category: "luxury",
    discount: 10,
    amenities: ["Free WiFi", "Swimming Pool", "Spa", "Restaurant"]
  },
  {
    id: 8,
    name: "Kanyakumari Ocean View Inn",
    location: "Kanyakumari, Tamil Nadu",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1632&q=80",
    rating: 4.4,
    reviewCount: 368,
    price: 9499,
    category: "standard",
    discount: 0,
    amenities: ["Free WiFi", "Ocean View", "Room Service"]
  }
];

interface HotelsListProps {
  filters?: any;
  searchTerm?: string;
}

const HotelsList = ({ filters, searchTerm }: HotelsListProps) => {
  const [hotels, setHotels] = useState<HotelProps[]>(mockHotels);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<string>("recommended");
  const [filteredCount, setFilteredCount] = useState<number>(mockHotels.length);
  
  // Apply filters and sorting
  useEffect(() => {
    let filteredHotels = [...mockHotels];
    console.log("Search term:", searchTerm);
    console.log("Filters:", filters);
    
    // Apply search term if provided (match hotel name or location)
    if (searchTerm && searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase().trim();
      console.log("Searching with term:", term);
      
      filteredHotels = filteredHotels.filter(hotel => {
        const nameMatch = hotel.name.toLowerCase().includes(term);
        const locationMatch = hotel.location.toLowerCase().includes(term);
        
        console.log(`Hotel: ${hotel.name}, Location: ${hotel.location}`);
        console.log(`Name match: ${nameMatch}, Location match: ${locationMatch}`);
        
        return nameMatch || locationMatch;
      });
    }
    
    // Apply filters if provided
    if (filters) {
      // Location filter - fixed to be less strict and improved for matching partial location names
      if (filters.location && filters.location.trim() !== "" && !searchTerm) {
        const location = filters.location.toLowerCase().trim();
        console.log("Filtering by location:", location);
        
        filteredHotels = filteredHotels.filter(hotel => {
          const nameMatch = hotel.name.toLowerCase().includes(location);
          const locationMatch = hotel.location.toLowerCase().includes(location);
          
          console.log(`Hotel: ${hotel.name}, Location: ${hotel.location}`);
          console.log(`Name match: ${nameMatch}, Location match: ${locationMatch}`);
          
          return nameMatch || locationMatch;
        });
      }
      
      // Price range filter
      if (filters.priceRange && filters.priceRange.length === 2) {
        filteredHotels = filteredHotels.filter(
          hotel => hotel.price >= filters.priceRange[0] && hotel.price <= filters.priceRange[1]
        );
      }
      
      // Rating filter
      if (filters.ratings && filters.ratings.length > 0) {
        filteredHotels = filteredHotels.filter(
          hotel => filters.ratings.some((rating: number) => Math.floor(hotel.rating) >= rating)
        );
      }
      
      // Property type filter
      if (filters.propertyTypes && filters.propertyTypes.length > 0) {
        filteredHotels = filteredHotels.filter(
          hotel => {
            if (filters.propertyTypes.includes("Hotel") && hotel.category === "standard") return true;
            if (filters.propertyTypes.includes("Resort") && hotel.category === "luxury") return true;
            if (filters.propertyTypes.includes("Villa") && hotel.category === "luxury") return true;
            if (filters.propertyTypes.includes("Apartment") && hotel.category === "budget") return true;
            if (filters.propertyTypes.includes("Guest House") && hotel.category === "budget") return true;
            return false;
          }
        );
      }
      
      // Amenities filter
      if (filters.amenities && filters.amenities.length > 0) {
        filteredHotels = filteredHotels.filter(
          hotel => filters.amenities.every((amenity: string) => hotel.amenities?.includes(amenity))
        );
      }
      
      // Guest count filter
      if (filters.guests && filters.guests > 0) {
        if (filters.guests >= 4) {
          filteredHotels = filteredHotels.filter(hotel => hotel.category !== "budget");
        }
      }

      // For dates, in a real app, you would check availability
      if (filters.checkIn && filters.checkOut) {
        console.log(`Checking availability between ${filters.checkIn} and ${filters.checkOut}`);
      }
    }
    
    // Apply sorting
    switch (sortBy) {
      case "price-low-high":
        filteredHotels.sort((a, b) => a.price - b.price);
        break;
      case "price-high-low":
        filteredHotels.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filteredHotels.sort((a, b) => b.rating - a.rating);
        break;
      case "recommended":
      default:
        filteredHotels.sort((a, b) => (b.rating * b.reviewCount) - (a.rating * a.reviewCount));
        break;
    }
    
    console.log("Filtered hotels count:", filteredHotels.length);
    
    // If no hotels match the filters, show a toast notification
    if (filteredHotels.length === 0 && filteredCount > 0) {
      toast.info("No hotels match your current filters", {
        description: "Try adjusting your search criteria to see more options."
      });
    }
    
    setFilteredCount(filteredHotels.length);
    setHotels(filteredHotels);
  }, [filters, sortBy, searchTerm]);

  return (
    <div>
      {/* List Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hotels ({hotels.length})</h1>
          <p className="text-gray-500">
            {hotels.length === 1 
              ? "1 hotel matches your search" 
              : `Showing ${hotels.length} available hotels`}
          </p>
        </div>
        
        <div className="flex gap-4">
          {/* Sort Dropdown */}
          <Select
            value={sortBy}
            onValueChange={(value) => setSortBy(value)}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by: Recommended" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recommended">Recommended</SelectItem>
              <SelectItem value="price-low-high">Price: Low to High</SelectItem>
              <SelectItem value="price-high-low">Price: High to Low</SelectItem>
              <SelectItem value="rating">Rating: High to Low</SelectItem>
            </SelectContent>
          </Select>
          
          {/* View Toggle */}
          <div className="flex bg-gray-100 rounded-md p-1">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              className={`p-2 ${viewMode === "grid" ? "bg-white shadow-sm" : "bg-transparent"}`}
              onClick={() => setViewMode("grid")}
            >
              <Grid className="h-5 w-5" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              className={`p-2 ${viewMode === "list" ? "bg-white shadow-sm" : "bg-transparent"}`}
              onClick={() => setViewMode("list")}
            >
              <List className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Applied Filters Display */}
      {(filters && (
        (filters.location && filters.location.trim() !== "") ||
        (filters.ratings && filters.ratings.length > 0) ||
        (filters.propertyTypes && filters.propertyTypes.length > 0) ||
        (filters.amenities && filters.amenities.length > 0) ||
        (filters.priceRange && (filters.priceRange[0] > 1000 || filters.priceRange[1] < 20000)) ||
        (filters.checkIn || filters.checkOut)
      )) && (
        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <h3 className="text-sm font-medium mb-2">Applied Filters:</h3>
          <div className="flex flex-wrap gap-2">
            {filters.location && filters.location.trim() !== "" && (
              <div className="bg-white text-xs px-3 py-1 rounded-full border border-gray-200">
                Location: {filters.location}
              </div>
            )}
            
            {filters.checkIn && (
              <div className="bg-white text-xs px-3 py-1 rounded-full border border-gray-200">
                Check-in: {filters.checkIn.toLocaleDateString()}
              </div>
            )}
            
            {filters.checkOut && (
              <div className="bg-white text-xs px-3 py-1 rounded-full border border-gray-200">
                Check-out: {filters.checkOut.toLocaleDateString()}
              </div>
            )}
            
            {filters.guests && filters.guests > 0 && (
              <div className="bg-white text-xs px-3 py-1 rounded-full border border-gray-200">
                Guests: {filters.guests}
              </div>
            )}
            
            {filters.priceRange && (filters.priceRange[0] > 1000 || filters.priceRange[1] < 20000) && (
              <div className="bg-white text-xs px-3 py-1 rounded-full border border-gray-200">
                Price: ₹{filters.priceRange[0].toLocaleString('en-IN')} - ₹{filters.priceRange[1].toLocaleString('en-IN')}
              </div>
            )}
            
            {filters.ratings && filters.ratings.map((rating: number) => (
              <div key={`rating-${rating}`} className="bg-white text-xs px-3 py-1 rounded-full border border-gray-200">
                {rating}+ Stars
              </div>
            ))}
            
            {filters.propertyTypes && filters.propertyTypes.map((type: string) => (
              <div key={`type-${type}`} className="bg-white text-xs px-3 py-1 rounded-full border border-gray-200">
                {type}
              </div>
            ))}
            
            {filters.amenities && filters.amenities.map((amenity: string) => (
              <div key={`amenity-${amenity}`} className="bg-white text-xs px-3 py-1 rounded-full border border-gray-200">
                {amenity}
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Hotel Cards */}
      {hotels.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No hotels found</h3>
          <p className="text-gray-600">
            Try adjusting your filters to find more options.
          </p>
        </div>
      ) : (
        <div className={`
          ${viewMode === "grid" ? 
            "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : 
            "space-y-6"}
        `}>
          {hotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HotelsList;
