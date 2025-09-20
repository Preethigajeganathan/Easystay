
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Calendar as CalendarIcon, Users, IndianRupee } from "lucide-react";

interface FilterValues {
  priceRange?: number[];
  ratings?: number[];
  propertyTypes?: string[];
  amenities?: string[];
  location?: string;
  guests?: number;
  checkIn?: Date;
  checkOut?: Date;
}

interface FiltersProps {
  onFilterChange: (filters: FilterValues) => void;
  initialFilters?: FilterValues;
}

const HotelFilters = ({ onFilterChange, initialFilters }: FiltersProps) => {
  const [priceRange, setPriceRange] = useState<number[]>(initialFilters?.priceRange || [1000, 20000]);
  const [ratings, setRatings] = useState<number[]>(initialFilters?.ratings || []);
  const [propertyTypes, setPropertyTypes] = useState<string[]>(initialFilters?.propertyTypes || []);
  const [amenities, setAmenities] = useState<string[]>(initialFilters?.amenities || []);
  const [checkIn, setCheckIn] = useState<Date | undefined>(initialFilters?.checkIn);
  const [checkOut, setCheckOut] = useState<Date | undefined>(initialFilters?.checkOut);
  const [guests, setGuests] = useState<number>(initialFilters?.guests || 2);

  // Update local state when initialFilters change
  useEffect(() => {
    if (initialFilters) {
      if (initialFilters.priceRange) setPriceRange(initialFilters.priceRange);
      if (initialFilters.ratings) setRatings(initialFilters.ratings);
      if (initialFilters.propertyTypes) setPropertyTypes(initialFilters.propertyTypes);
      if (initialFilters.amenities) setAmenities(initialFilters.amenities);
      if (initialFilters.checkIn) setCheckIn(initialFilters.checkIn);
      if (initialFilters.checkOut) setCheckOut(initialFilters.checkOut);
      if (initialFilters.guests) setGuests(initialFilters.guests);
    }
  }, [initialFilters]);

  const handlePriceChange = (value: number[]) => {
    setPriceRange(value);
    applyFilters({ priceRange: value });
  };

  const handleRatingChange = (rating: number) => {
    const newRatings = ratings.includes(rating)
      ? ratings.filter(r => r !== rating)
      : [...ratings, rating];
    
    setRatings(newRatings);
    applyFilters({ ratings: newRatings });
  };

  const handlePropertyTypeChange = (type: string) => {
    const newTypes = propertyTypes.includes(type)
      ? propertyTypes.filter(t => t !== type)
      : [...propertyTypes, type];
    
    setPropertyTypes(newTypes);
    applyFilters({ propertyTypes: newTypes });
  };

  const handleAmenityChange = (amenity: string) => {
    const newAmenities = amenities.includes(amenity)
      ? amenities.filter(a => a !== amenity)
      : [...amenities, amenity];
    
    setAmenities(newAmenities);
    applyFilters({ amenities: newAmenities });
  };

  const handleCheckInChange = (date: Date | undefined) => {
    setCheckIn(date);
    applyFilters({ checkIn: date });
  };

  const handleCheckOutChange = (date: Date | undefined) => {
    setCheckOut(date);
    applyFilters({ checkOut: date });
  };

  const handleGuestsChange = (value: number) => {
    setGuests(value);
    applyFilters({ guests: value });
  };

  const applyFilters = (changedFilters: FilterValues) => {
    const allFilters = {
      priceRange: changedFilters.priceRange !== undefined ? changedFilters.priceRange : priceRange,
      ratings: changedFilters.ratings !== undefined ? changedFilters.ratings : ratings,
      propertyTypes: changedFilters.propertyTypes !== undefined ? changedFilters.propertyTypes : propertyTypes,
      amenities: changedFilters.amenities !== undefined ? changedFilters.amenities : amenities,
      checkIn: changedFilters.checkIn !== undefined ? changedFilters.checkIn : checkIn,
      checkOut: changedFilters.checkOut !== undefined ? changedFilters.checkOut : checkOut,
      guests: changedFilters.guests !== undefined ? changedFilters.guests : guests,
    };
    
    onFilterChange(allFilters);
  };

  const clearFilters = () => {
    setPriceRange([1000, 20000]);
    setRatings([]);
    setPropertyTypes([]);
    setAmenities([]);
    setCheckIn(undefined);
    setCheckOut(undefined);
    setGuests(2);
    
    onFilterChange({
      priceRange: [1000, 20000],
      ratings: [],
      propertyTypes: [],
      amenities: [],
      checkIn: undefined,
      checkOut: undefined,
      guests: 2,
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Filters</h2>
        <Button 
          variant="ghost" 
          className="text-sm text-brand-purple hover:text-brand-purple-dark"
          onClick={clearFilters}
        >
          Clear all
        </Button>
      </div>

      <Accordion type="multiple" defaultValue={["dates", "guests", "price", "rating", "property", "amenities"]} className="space-y-4">
        {/* Dates */}
        <AccordionItem value="dates" className="border-b-0">
          <AccordionTrigger className="py-3 text-base font-medium">Dates</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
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
                      <CalendarIcon className="mr-2 h-4 w-4 text-gray-400" />
                      {checkIn ? (
                        format(checkIn, "PPP")
                      ) : (
                        <span>Select date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white pointer-events-auto" align="start">
                    <Calendar
                      mode="single"
                      selected={checkIn}
                      onSelect={handleCheckInChange}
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
                      <CalendarIcon className="mr-2 h-4 w-4 text-gray-400" />
                      {checkOut ? (
                        format(checkOut, "PPP")
                      ) : (
                        <span>Select date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white pointer-events-auto" align="start">
                    <Calendar
                      mode="single"
                      selected={checkOut}
                      onSelect={handleCheckOutChange}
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
          </AccordionContent>
        </AccordionItem>

        {/* Guests */}
        <AccordionItem value="guests" className="border-b-0">
          <AccordionTrigger className="py-3 text-base font-medium">Guests</AccordionTrigger>
          <AccordionContent>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={guests}
                onChange={(e) => handleGuestsChange(parseInt(e.target.value))}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-purple focus:border-brand-purple appearance-none"
              >
                <option value={1}>1 Guest</option>
                <option value={2}>2 Guests</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4 Guests</option>
                <option value={5}>5+ Guests</option>
              </select>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Price Range */}
        <AccordionItem value="price" className="border-b-0">
          <AccordionTrigger className="py-3 text-base font-medium">Price Range</AccordionTrigger>
          <AccordionContent>
            <div className="mt-2 mb-4">
              <Slider 
                defaultValue={[1000, 20000]} 
                min={0} 
                max={30000}
                step={500}
                value={priceRange}
                onValueChange={handlePriceChange}
                className="my-6"
              />
              <div className="flex justify-between text-sm">
                <span className="flex items-center">
                  <IndianRupee className="h-3 w-3 mr-1" />
                  {priceRange[0].toLocaleString('en-IN')}
                </span>
                <span className="flex items-center">
                  <IndianRupee className="h-3 w-3 mr-1" />
                  {priceRange[1].toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Star Rating */}
        <AccordionItem value="rating" className="border-b-0">
          <AccordionTrigger className="py-3 text-base font-medium">Star Rating</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`rating-${rating}`} 
                    checked={ratings.includes(rating)}
                    onCheckedChange={() => handleRatingChange(rating)}
                  />
                  <Label htmlFor={`rating-${rating}`} className="flex items-center cursor-pointer">
                    {Array.from({ length: rating }).map((_, i) => (
                      <svg 
                        key={i} 
                        className="w-4 h-4 text-yellow-500 fill-current" 
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                    {Array.from({ length: 5 - rating }).map((_, i) => (
                      <svg 
                        key={i} 
                        className="w-4 h-4 text-gray-300 fill-current" 
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                    <span className="ml-1">& Up</span>
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Property Type */}
        <AccordionItem value="property" className="border-b-0">
          <AccordionTrigger className="py-3 text-base font-medium">Property Type</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {["Hotel", "Resort", "Villa", "Apartment", "Guest House"].map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`type-${type}`} 
                    checked={propertyTypes.includes(type)}
                    onCheckedChange={() => handlePropertyTypeChange(type)}
                  />
                  <Label htmlFor={`type-${type}`} className="cursor-pointer">
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Amenities */}
        <AccordionItem value="amenities" className="border-b-0">
          <AccordionTrigger className="py-3 text-base font-medium">Amenities</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {[
                "Free WiFi", 
                "Swimming Pool", 
                "Spa", 
                "Fitness Center", 
                "Restaurant", 
                "Room Service", 
                "Airport Shuttle", 
                "Free Parking",
                "Air Conditioning",
                "Beachfront"
              ].map((amenity) => (
                <div key={amenity} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`amenity-${amenity}`} 
                    checked={amenities.includes(amenity)}
                    onCheckedChange={() => handleAmenityChange(amenity)}
                  />
                  <Label htmlFor={`amenity-${amenity}`} className="cursor-pointer">
                    {amenity}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Button 
        className="w-full mt-6 bg-brand-purple hover:bg-brand-purple-dark"
        onClick={() => applyFilters({})}
      >
        Apply Filters
      </Button>
    </div>
  );
};

export default HotelFilters;
