import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar, Users, MapPin, Search } from "lucide-react";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const HeroSection = () => {
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [location, setLocation] = useState("");
  const [guests, setGuests] = useState(2);
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!location.trim()) {
      toast.error("Please enter a destination");
      return;
    }

    console.log("Searching with location:", location);
    
    const queryParams = new URLSearchParams();
    queryParams.append("location", location);
    queryParams.append("guests", guests.toString());
    
    if (checkIn) {
      queryParams.append("checkIn", checkIn.toISOString());
    }
    
    if (checkOut) {
      queryParams.append("checkOut", checkOut.toISOString());
    }

    navigate(`/hotels?${queryParams.toString()}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (location.trim()) {
        console.log("Enter key pressed, searching with location:", location);
        const queryParams = new URLSearchParams();
        queryParams.append("location", location);
        navigate(`/hotels?${queryParams.toString()}`);
      } else {
        toast.error("Please enter a destination");
      }
    }
  };

  return (
    <div className="relative bg-gradient-to-r from-brand-purple-light to-white py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Find Your Perfect Stay
          </h1>
          <p className="text-xl text-gray-700 mb-8">
            Discover the best hotels with great prices and personalized recommendations
          </p>

          {/* Search Form */}
          <div className="bg-white rounded-xl shadow-lg p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {/* Location */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Where are you going?"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-purple focus:border-brand-purple"
                  />
                </div>
              </div>

              {/* Guests */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Guests
                </label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-purple focus:border-brand-purple appearance-none"
                  >
                    <option value={1}>1 Guest</option>
                    <option value={2}>2 Guests</option>
                    <option value={3}>3 Guests</option>
                    <option value={4}>4 Guests</option>
                    <option value={5}>5+ Guests</option>
                  </select>
                </div>
              </div>

              {/* Check-in */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Check-in
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal border-gray-300",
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
                      disabled={(date) => date < new Date()}
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Check-out */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Check-out
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal border-gray-300",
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
                      disabled={(date) => 
                        date < new Date() || (checkIn && date <= checkIn)
                      }
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {/* Search Button */}
            <Button 
              className="w-full bg-brand-purple hover:bg-brand-purple-dark flex items-center justify-center space-x-2"
              onClick={handleSearch}
            >
              <Search className="h-5 w-5" />
              <span>Search Hotels</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="hidden lg:block absolute top-1/2 right-0 transform -translate-y-1/2 w-2/5">
        <div className="relative">
          <div className="absolute top-0 left-0 w-full h-full bg-brand-purple opacity-10 rounded-l-3xl"></div>
          <div className="absolute -top-12 -left-12 w-40 h-40 bg-brand-purple opacity-10 rounded-full"></div>
          <div className="absolute bottom-20 -left-20 w-60 h-60 bg-brand-purple opacity-10 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
