
import { Link } from "react-router-dom";
import { Star, MapPin, IndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface HotelProps {
  id: number;
  name: string;
  location: string;
  image: string;
  rating: number;
  reviewCount: number;
  price: number;
  category?: "luxury" | "standard" | "budget";
  discount?: number;
  amenities?: string[];
}

const HotelCard = ({ hotel }: { hotel: HotelProps }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
      {/* Hotel Image */}
      <div className="relative">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-48 object-cover"
        />
        {hotel.discount && hotel.discount > 0 && (
          <Badge className="absolute top-3 left-3 bg-hotel-luxury text-white">
            {hotel.discount}% OFF
          </Badge>
        )}
        {hotel.category && (
          <Badge 
            className={`absolute top-3 right-3 text-white
              ${hotel.category === "luxury" ? "bg-hotel-luxury" : 
                hotel.category === "standard" ? "bg-hotel-standard" : "bg-hotel-budget"}`}
          >
            {hotel.category.charAt(0).toUpperCase() + hotel.category.slice(1)}
          </Badge>
        )}
      </div>

      {/* Hotel Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <MapPin className="h-4 w-4 mr-1" />
          <span>{hotel.location}</span>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {hotel.name}
        </h3>

        <div className="flex items-center mb-3">
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
            <span className="ml-1 text-gray-700 font-medium">
              {hotel.rating}
            </span>
          </div>
          <span className="text-gray-500 text-sm ml-2">
            ({hotel.reviewCount} reviews)
          </span>
        </div>

        {hotel.amenities && (
          <div className="flex flex-wrap gap-1 mb-3">
            {hotel.amenities.slice(0, 3).map((amenity) => (
              <Badge key={amenity} variant="outline" className="text-xs font-normal">
                {amenity}
              </Badge>
            ))}
            {hotel.amenities.length > 3 && (
              <Badge variant="outline" className="text-xs font-normal">
                +{hotel.amenities.length - 3} more
              </Badge>
            )}
          </div>
        )}

        <div className="mt-auto flex justify-between items-center">
          <div className="flex items-center">
            <IndianRupee className="h-4 w-4 mr-1" />
            <span className="text-lg font-bold text-gray-900">
              {hotel.price}
            </span>
            <span className="text-gray-500 text-sm"> / night</span>
          </div>
          <Link to={`/hotels/${hotel.id}`}>
            <Button variant="outline" size="sm" className="text-brand-purple border-brand-purple hover:bg-brand-purple-light">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
