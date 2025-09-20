
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, IndianRupee } from "lucide-react";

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
    discountedPrice: 11199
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
    discountedPrice: 15000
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
    discountedPrice: 10399
  }
];

const formatRemainingDays = (expiryDate: string): string => {
  const today = new Date();
  const expiry = new Date(expiryDate);
  const timeDiff = expiry.getTime() - today.getTime();
  const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
  
  return daysDiff <= 0 ? "Expired" : `${daysDiff} days left`;
};

const SpecialDeals = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Limited Time Offers</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Take advantage of these exclusive deals and save on your next hotel booking
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {deals.map((deal) => (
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
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{deal.title}</h3>
                <p className="text-gray-600 mb-4">{deal.description}</p>
                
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
        
        <div className="text-center mt-10">
          <Link to="/deals">
            <Button variant="outline" className="border-brand-purple text-brand-purple hover:bg-brand-purple-light">
              View All Deals
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SpecialDeals;
