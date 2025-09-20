
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Filter, IndianRupee, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

const deals = [
  {
    id: 1,
    title: "Summer Getaway Sale",
    description: "Get up to 30% off on beach resorts in Goa and Kerala",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    expiry: "2025-08-31",
    discount: 30,
    color: "bg-hotel-budget",
    basePrice: 15999,
    discountedPrice: 11199,
    location: "Various locations in Goa and Kerala",
    rating: 4.7,
    category: "beach",
    featured: true
  },
  {
    id: 2,
    title: "Luxury Weekend Escape",
    description: "Book 2 nights, get 1 night free at select luxury hotels in Rajasthan",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    expiry: "2025-09-15",
    discount: 33,
    color: "bg-hotel-luxury",
    basePrice: 22500,
    discountedPrice: 15000,
    location: "Jaipur and Udaipur, Rajasthan",
    rating: 4.9,
    category: "luxury",
    featured: true
  },
  {
    id: 3,
    title: "Business Travel Deal",
    description: "Special rates for business travelers in Delhi, Mumbai and Bangalore",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    expiry: "2025-12-31",
    discount: 20,
    color: "bg-hotel-standard",
    basePrice: 12999,
    discountedPrice: 10399,
    location: "Delhi, Mumbai, and Bangalore",
    rating: 4.5,
    category: "business",
    featured: false
  },
  {
    id: 4,
    title: "Hill Station Retreat",
    description: "Enjoy 25% off on hotels in popular hill stations",
    image: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    expiry: "2025-10-30",
    discount: 25,
    color: "bg-hotel-standard",
    basePrice: 14999,
    discountedPrice: 11249,
    location: "Shimla, Mussoorie, and Ooty",
    rating: 4.6,
    category: "hills",
    featured: false
  },
  {
    id: 5,
    title: "Family Holiday Package",
    description: "Special family packages with kid-friendly activities",
    image: "https://images.unsplash.com/photo-1584132905271-512c958d674a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    expiry: "2025-11-30",
    discount: 15,
    color: "bg-hotel-budget",
    basePrice: 18999,
    discountedPrice: 16149,
    location: "Various family-friendly destinations across India",
    rating: 4.8,
    category: "family",
    featured: true
  },
  {
    id: 6,
    title: "Cultural Heritage Tour",
    description: "Explore India's cultural heritage with special hotel deals",
    image: "https://images.unsplash.com/photo-1585506942812-e72b29cef752?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    expiry: "2025-09-30",
    discount: 18,
    color: "bg-hotel-luxury",
    basePrice: 16999,
    discountedPrice: 13939,
    location: "Agra, Varanasi, and Hampi",
    rating: 4.7,
    category: "cultural",
    featured: false
  }
];

const formatRemainingDays = (expiryDate: string): string => {
  const today = new Date();
  const expiry = new Date(expiryDate);
  const timeDiff = expiry.getTime() - today.getTime();
  const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
  
  return daysDiff <= 0 ? "Expired" : `${daysDiff} days left`;
};

const DealsPage = () => {
  const [priceRange, setPriceRange] = useState<number[]>([5000, 25000]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  
  const toggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };
  
  const filteredDeals = deals.filter(deal => {
    const matchesSearch = deal.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          deal.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          deal.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(deal.category);
    
    const matchesPrice = deal.discountedPrice >= priceRange[0] && deal.discountedPrice <= priceRange[1];
    
    return matchesSearch && matchesCategory && matchesPrice;
  });
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Special Deals & Offers</h1>
            <p className="text-gray-600 max-w-3xl">
              Find the best deals on hotels across India. Book early to secure these limited-time offers.
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8">
            {/* Filters - Mobile Toggle */}
            <div className="md:hidden">
              <Button 
                variant="outline" 
                className="w-full mb-4 flex items-center justify-center"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="mr-2 h-4 w-4" /> 
                {showFilters ? "Hide Filters" : "Show Filters"}
              </Button>
            </div>
            
            {/* Filters Section */}
            <div className={`w-full md:w-1/4 ${showFilters ? 'block' : 'hidden md:block'}`}>
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="font-semibold text-lg mb-4">Search Deals</h2>
                <Input
                  placeholder="Search by location, title..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="mb-6"
                />
                
                <div className="mb-6">
                  <h3 className="font-medium mb-3">Price Range</h3>
                  <Slider
                    value={priceRange}
                    min={1000}
                    max={30000}
                    step={1000}
                    onValueChange={setPriceRange}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>₹{priceRange[0].toLocaleString('en-IN')}</span>
                    <span>₹{priceRange[1].toLocaleString('en-IN')}</span>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">Categories</h3>
                  <div className="space-y-2">
                    {["luxury", "beach", "business", "hills", "family", "cultural"].map((category) => (
                      <div key={category} className="flex items-center">
                        <Checkbox
                          id={`category-${category}`}
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={() => toggleCategory(category)}
                        />
                        <Label htmlFor={`category-${category}`} className="ml-2 capitalize">
                          {category}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Deals Listing */}
            <div className="w-full md:w-3/4">
              {filteredDeals.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDeals.map(deal => (
                    <div 
                      key={deal.id} 
                      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
                    >
                      <div className="relative">
                        <img 
                          src={deal.image} 
                          alt={deal.title} 
                          className="w-full h-48 object-cover"
                        />
                        <Badge className={`absolute top-3 right-3 ${deal.color} text-white`}>
                          {deal.discount}% OFF
                        </Badge>
                        {deal.featured && (
                          <Badge className="absolute top-3 left-3 bg-brand-purple text-white">
                            Featured
                          </Badge>
                        )}
                      </div>
                      
                      <div className="p-6">
                        <h3 className="text-xl font-semibold mb-2">{deal.title}</h3>
                        <p className="text-gray-600 mb-3 line-clamp-2">{deal.description}</p>
                        
                        <div className="flex items-center text-sm text-gray-500 mb-2">
                          <Star className="h-4 w-4 mr-1 text-yellow-500 fill-yellow-500" />
                          <span>{deal.rating}</span>
                        </div>
                        
                        <div className="flex items-center text-sm text-gray-500 mb-4">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{formatRemainingDays(deal.expiry)}</span>
                        </div>
                        
                        <div className="flex items-center mb-4">
                          <div className="flex items-center">
                            <span className="text-gray-500 line-through text-sm mr-2 flex items-center">
                              <IndianRupee className="h-3 w-3" />
                              {deal.basePrice.toLocaleString('en-IN')}
                            </span>
                            <span className="text-lg font-bold text-gray-900 flex items-center">
                              <IndianRupee className="h-4 w-4" />
                              {deal.discountedPrice.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                        
                        <Link to={`/deals/${deal.id}`}>
                          <Button className="w-full bg-brand-purple hover:bg-brand-purple-dark">
                            View Deal
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-lg p-8 text-center">
                  <p className="text-gray-500 mb-4">No deals match your search criteria.</p>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedCategories([]);
                      setPriceRange([5000, 25000]);
                    }}
                  >
                    Reset Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DealsPage;
