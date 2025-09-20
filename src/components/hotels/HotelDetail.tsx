import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { 
  Star, 
  MapPin, 
  Wifi, 
  Coffee, 
  Utensils, 
  Car, 
  Tv, 
  Calendar,
  Users, 
  ChevronLeft,
  ChevronRight,
  Heart,
  IndianRupee
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import PaymentModal from "./PaymentModal";
import { featuredHotels } from "../home/FeaturedHotels";
import { useToast } from "@/hooks/use-toast";

const HotelDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(2);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const numericId = id ? parseInt(id) : 0;
  const hotel = featuredHotels.find(h => h.id === numericId);
  
  if (!hotel) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Hotel not found</h2>
        <p className="mb-6">The hotel you're looking for doesn't exist or has been removed.</p>
        <Link to="/hotels">
          <Button>View All Hotels</Button>
        </Link>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === hotel.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? hotel.images.length - 1 : prevIndex - 1
    );
  };

  const discountedPrice = hotel.discount 
    ? Math.round(hotel.price * (1 - hotel.discount / 100)) 
    : hotel.price;

  const handleBookNow = () => {
    if (!checkIn || !checkOut) {
      toast({
        title: "Error",
        description: "Please select check-in and check-out dates",
        variant: "destructive",
      });
      return;
    }

    const user = localStorage.getItem("user");
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to book a hotel",
        variant: "destructive",
      });
      localStorage.setItem("redirectAfterLogin", `/hotels/${id}`);
      navigate("/login");
      return;
    }

    setShowPaymentModal(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:text-brand-purple">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/hotels" className="hover:text-brand-purple">Hotels</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-700">{hotel.name}</span>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{hotel.name}</h1>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center">
              <MapPin className="h-4 w-4 text-gray-500 mr-1" />
              <span>{hotel.location}</span>
            </div>
            <div className="flex items-center">
              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 mr-1" />
              <span className="font-medium">{hotel.rating}</span>
              <span className="text-gray-500 ml-1">({hotel.reviewCount} reviews)</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2 mt-4 md:mt-0">
          <Button 
            variant="outline" 
            size="icon"
            className={cn(
              "rounded-full",
              isFavorite ? "text-red-500 border-red-200 bg-red-50" : ""
            )}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <Heart className={cn("h-5 w-5", isFavorite ? "fill-red-500" : "")} />
          </Button>
          <Button variant="outline">Share</Button>
        </div>
      </div>

      <div className="relative w-full h-[400px] rounded-xl overflow-hidden mb-8">
        <img 
          src={hotel.images[currentImageIndex]} 
          alt={`${hotel.name} - Image ${currentImageIndex + 1}`} 
          className="w-full h-full object-cover"
        />
        
        <div className="absolute inset-0 flex items-center justify-between px-4">
          <Button 
            variant="ghost" 
            size="icon"
            className="h-10 w-10 rounded-full bg-white/70 hover:bg-white/90"
            onClick={prevImage}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            className="h-10 w-10 rounded-full bg-white/70 hover:bg-white/90"
            onClick={nextImage}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
        
        <div className="absolute bottom-4 right-4 bg-black/60 text-white text-sm px-3 py-1 rounded-full">
          {currentImageIndex + 1} / {hotel.images.length}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Tabs defaultValue="overview">
            <TabsList className="mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="amenities">Amenities</TabsTrigger>
              <TabsTrigger value="rooms">Rooms</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-4">About this hotel</h2>
                <p className="text-gray-700">{hotel.description}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">Location</h3>
                <p className="text-gray-700 mb-4">{hotel.address}</p>
                <div className="bg-gray-200 h-48 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Map will be displayed here</p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="amenities">
              <h2 className="text-xl font-semibold mb-4">Amenities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {hotel.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center">
                    {amenity.includes("WiFi") ? <Wifi className="h-5 w-5 mr-2 text-gray-600" /> : 
                     amenity.includes("Restaurant") ? <Utensils className="h-5 w-5 mr-2 text-gray-600" /> :
                     amenity.includes("Parking") ? <Car className="h-5 w-5 mr-2 text-gray-600" /> :
                     amenity.includes("TV") ? <Tv className="h-5 w-5 mr-2 text-gray-600" /> : 
                     amenity.includes("Coffee") ? <Coffee className="h-5 w-5 mr-2 text-gray-600" /> :
                     <div className="h-2 w-2 bg-gray-400 rounded-full mr-3 ml-1" />}
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="rooms">
              <h2 className="text-xl font-semibold mb-4">Available Rooms</h2>
              <div className="space-y-6">
                {hotel.rooms.map((room) => (
                  <div key={room.id} className="border rounded-lg overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-3">
                      <div className="h-48 md:h-full">
                        <img 
                          src={room.image} 
                          alt={room.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 md:col-span-2">
                        <h3 className="text-lg font-semibold mb-2">{room.name}</h3>
                        <p className="text-gray-700 mb-4">{room.description}</p>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <div className="text-sm text-gray-500">Room Size</div>
                            <div className="font-medium">{room.size}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-500">Bed Type</div>
                            <div className="font-medium">{room.bedType}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-500">Capacity</div>
                            <div className="font-medium">{room.capacity} Guests</div>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <div className="flex items-center">
                            <IndianRupee className="h-4 w-4 mr-1" />
                            <span className="text-xl font-bold">{room.price}</span>
                            <span className="text-gray-500 text-sm"> / night</span>
                          </div>
                          <Button>Select Room</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="reviews">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Reviews</h2>
                <Button>Write a Review</Button>
              </div>
              
              <div className="space-y-6">
                {hotel.reviews.map((review) => (
                  <div key={review.id} className="border-b pb-6 last:border-0">
                    <div className="flex justify-between mb-2">
                      <div className="font-semibold">{review.user}</div>
                      <div className="text-sm text-gray-500">{review.date}</div>
                    </div>
                    <div className="flex mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 ${i < review.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`} 
                        />
                      ))}
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
        
        <div>
          <div className="bg-white border rounded-xl shadow-md p-6 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <IndianRupee className="h-5 w-5 mr-1" />
                <span className="text-2xl font-bold text-gray-900">
                  {discountedPrice}
                </span>
                <span className="text-gray-500 text-sm"> / night</span>
              </div>
              {hotel.discount && hotel.discount > 0 && (
                <Badge className="bg-hotel-luxury text-white">
                  {hotel.discount}% OFF
                </Badge>
              )}
            </div>
            
            <div className="border rounded-lg overflow-hidden mb-4">
              <div className="p-4 border-b">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Check-in
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal border-0 p-0",
                        !checkIn && "text-gray-500"
                      )}
                    >
                      <Calendar className="mr-2 h-4 w-4 text-gray-400" />
                      {checkIn ? (
                        format(checkIn, "PPP")
                      ) : (
                        <span>Select date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white pointer-events-auto" align="start">
                    <CalendarComponent
                      mode="single"
                      selected={checkIn}
                      onSelect={setCheckIn}
                      initialFocus
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
              
              <div className="p-4 border-b">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Check-out
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal border-0 p-0",
                        !checkOut && "text-gray-500"
                      )}
                    >
                      <Calendar className="mr-2 h-4 w-4 text-gray-400" />
                      {checkOut ? (
                        format(checkOut, "PPP")
                      ) : (
                        <span>Select date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white pointer-events-auto" align="start">
                    <CalendarComponent
                      mode="single"
                      selected={checkOut}
                      onSelect={setCheckOut}
                      initialFocus
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
              
              <div className="p-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Guests
                </label>
                <div className="relative">
                  <Users className="absolute left-0 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full pl-8 pr-4 py-2 border-0 focus:ring-0 focus:outline-none appearance-none bg-transparent"
                  >
                    <option value={1}>1 Guest</option>
                    <option value={2}>2 Guests</option>
                    <option value={3}>3 Guests</option>
                    <option value={4}>4 Guests</option>
                    <option value={5}>5+ Guests</option>
                  </select>
                </div>
              </div>
            </div>
            
            <Button 
              className="w-full bg-brand-purple hover:bg-brand-purple-dark mb-4"
              onClick={handleBookNow}
            >
              Book Now
            </Button>
            
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600">₹{discountedPrice} x 5 nights</span>
                <span>₹{discountedPrice * 5}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cleaning fee</span>
                <span>₹2,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Service fee</span>
                <span>₹1,500</span>
              </div>
              <div className="border-t pt-2 mt-2 flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{discountedPrice * 5 + 2000 + 1500}</span>
              </div>
            </div>
            
            <div className="text-center text-sm text-gray-500">
              You won't be charged yet
            </div>
          </div>
        </div>
      </div>
      
      {showPaymentModal && (
        <PaymentModal 
          hotel={hotel}
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
          totalAmount={discountedPrice * 5 + 2000 + 1500}
          onClose={() => setShowPaymentModal(false)}
        />
      )}
    </div>
  );
};

export default HotelDetail;
