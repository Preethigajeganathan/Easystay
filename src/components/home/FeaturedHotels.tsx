
import { Link } from "react-router-dom";
import { Star, MapPin, IndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Enhanced sample data for featured hotels
const featuredHotels = [
  {
    id: 1,
    name: "Grand Chennai Resort",
    location: "Chennai, Tamil Nadu",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      "https://images.unsplash.com/photo-1560200353-ce0a76b1d438?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1374&q=80",
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1421&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    ],
    rating: 4.8,
    reviewCount: 1024,
    price: 12999,
    category: "luxury",
    discount: 15,
    description: "Nestled amid lush tropical gardens with breathtaking views of the Bay of Bengal, the Grand Chennai Resort offers a perfect blend of luxury, comfort, and exceptional service. This beachfront paradise features elegantly appointed rooms and suites, world-class dining options, a rejuvenating spa, and a range of recreational activities.",
    address: "123 East Coast Road, Chennai, Tamil Nadu, India",
    amenities: [
      "Free WiFi",
      "Swimming Pool",
      "Spa",
      "Fitness Center",
      "Restaurant",
      "Bar/Lounge",
      "Room Service",
      "Airport Shuttle",
      "Beachfront",
      "Air Conditioning",
      "Parking",
      "Concierge",
      "Laundry Service"
    ],
    rooms: [
      {
        id: 1,
        name: "Deluxe Ocean View Room",
        description: "Spacious room with stunning ocean views, king-sized bed, and luxury amenities.",
        price: 12999,
        capacity: 2,
        size: "45 m²",
        bedType: "King",
        image: "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1421&q=80",
      },
      {
        id: 2,
        name: "Premium Suite",
        description: "Luxury suite with separate living area, private balcony, and exclusive amenities.",
        price: 18999,
        capacity: 2,
        size: "75 m²",
        bedType: "King",
        image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      },
      {
        id: 3,
        name: "Family Room",
        description: "Comfortable room for families with two queen beds and additional space.",
        price: 14999,
        capacity: 4,
        size: "55 m²",
        bedType: "2 Queens",
        image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      }
    ],
    reviews: [
      {
        id: 1,
        user: "Priya S.",
        date: "July 15, 2023",
        rating: 5,
        comment: "Absolutely stunning resort with impeccable service. The ocean view from our room was breathtaking, and the staff went above and beyond to make our stay special. The food at all restaurants was exceptional. We'll definitely be back!"
      },
      {
        id: 2,
        user: "Raj M.",
        date: "June 3, 2023",
        rating: 4,
        comment: "Beautiful property with great amenities. The pool area is gorgeous, and the beach access is convenient. Rooms are spacious and well-appointed. Only minor issue was slow service at the main restaurant during peak hours."
      },
      {
        id: 3,
        user: "Deepa R.",
        date: "May 22, 2023",
        rating: 5,
        comment: "One of the best resorts I've ever stayed at in Tamil Nadu. Everything from check-in to check-out was flawless. The spa treatments are a must-try! Can't wait to return next year."
      }
    ]
  },
  {
    id: 2,
    name: "Kerala Backwaters Resort",
    location: "Alleppey, Kerala",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1480&q=80",
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1480&q=80",
      "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      "https://images.unsplash.com/photo-1544124499-58912cbddaad?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      "https://images.unsplash.com/photo-1618658751021-3ca0594976bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      "https://images.unsplash.com/photo-1623625434462-e5e42318ae49?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80",
    ],
    rating: 4.9,
    reviewCount: 846,
    price: 15999,
    category: "luxury",
    discount: 0,
    description: "Experience the tranquil beauty of Kerala's famous backwaters at this eco-friendly resort that floats on the serene waters of Vembanad Lake. Each villa is a traditional Kerala house boat redesigned with modern luxuries. Indulge in authentic Kerala cuisine and Ayurvedic spa treatments while surrounded by palm trees and water lilies.",
    address: "Finishing Point Road, Alleppey, Kerala, India",
    amenities: [
      "Free WiFi",
      "Private Jetty",
      "Ayurvedic Spa",
      "Restaurant",
      "Water Activities",
      "Air Conditioning",
      "Room Service",
      "Outdoor Pool",
      "Yoga Deck",
      "Bar/Lounge",
      "Eco-friendly",
      "Garden"
    ],
    rooms: [
      {
        id: 1,
        name: "Luxury Houseboat Suite",
        description: "Traditional Kerala houseboat converted into a luxury suite with water views.",
        price: 15999,
        capacity: 2,
        size: "60 m²",
        bedType: "King",
        image: "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      },
      {
        id: 2,
        name: "Waterfront Villa",
        description: "Spacious villa with private deck directly on the backwaters.",
        price: 21999,
        capacity: 2,
        size: "80 m²",
        bedType: "King",
        image: "https://images.unsplash.com/photo-1618658751021-3ca0594976bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      },
      {
        id: 3,
        name: "Garden Cottage",
        description: "Cozy cottage set within the tropical garden with partial water views.",
        price: 13999,
        capacity: 2,
        size: "45 m²",
        bedType: "Queen",
        image: "https://images.unsplash.com/photo-1623625434462-e5e42318ae49?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80",
      }
    ],
    reviews: [
      {
        id: 1,
        user: "Arjun K.",
        date: "August 2, 2023",
        rating: 5,
        comment: "The perfect place to relax and unwind. Waking up to the gentle sounds of water and birds was magical. The staff were incredible and the food was some of the best I've had in Kerala."
      },
      {
        id: 2,
        user: "Sarah L.",
        date: "July 12, 2023",
        rating: 5,
        comment: "A truly unforgettable experience! Our houseboat suite was gorgeous and the guided backwater tours were fascinating. Highly recommend the sunset cruise and the Ayurvedic treatments."
      },
      {
        id: 3,
        user: "Vijay M.",
        date: "June 28, 2023",
        rating: 4,
        comment: "Beautiful location and excellent service. The traditional Kerala meals were authentic and delicious. Only suggestion would be to improve the WiFi connectivity in some areas."
      }
    ]
  },
  {
    id: 3,
    name: "Urban Loft Mumbai",
    location: "Mumbai, Maharashtra",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      "https://images.unsplash.com/photo-1621293954908-907159247fc8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      "https://images.unsplash.com/photo-1614267157481-ca2b81ac6fcc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    ],
    rating: 4.6,
    reviewCount: 532,
    price: 8999,
    category: "standard",
    discount: 8,
    description: "Located in the heart of Mumbai's business district, Urban Loft combines contemporary design with efficient service. Each room features sleek furnishings and city views. The hotel offers a 24-hour business center, a rooftop infinity pool overlooking the skyline, and a trendy restaurant serving international cuisine.",
    address: "42 Nariman Point, Mumbai, Maharashtra, India",
    amenities: [
      "Free WiFi",
      "Rooftop Pool",
      "Fitness Center",
      "Business Center",
      "Restaurant",
      "Bar/Lounge",
      "Room Service",
      "Concierge",
      "Air Conditioning",
      "Laundry Service",
      "Airport Transfer",
      "Meeting Rooms"
    ],
    rooms: [
      {
        id: 1,
        name: "Standard City View Room",
        description: "Modern room with city views, work desk, and high-speed internet.",
        price: 8999,
        capacity: 2,
        size: "32 m²",
        bedType: "Queen",
        image: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80",
      },
      {
        id: 2,
        name: "Executive Suite",
        description: "Spacious suite with separate living area and premium amenities.",
        price: 14999,
        capacity: 2,
        size: "55 m²",
        bedType: "King",
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      },
      {
        id: 3,
        name: "Deluxe Twin Room",
        description: "Comfortable room with two beds, ideal for business travelers or friends.",
        price: 9999,
        capacity: 2,
        size: "35 m²",
        bedType: "2 Singles",
        image: "https://images.unsplash.com/photo-1621293954908-907159247fc8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      }
    ],
    reviews: [
      {
        id: 1,
        user: "Ravi P.",
        date: "September 5, 2023",
        rating: 4,
        comment: "Excellent location for business travelers. The rooms are modern and clean, and the staff is efficient. The rooftop pool is a great place to unwind after a long day of meetings."
      },
      {
        id: 2,
        user: "Neha S.",
        date: "August 17, 2023",
        rating: 5,
        comment: "Perfect urban getaway! The views from our room were spectacular, especially at night. The restaurant serves delicious food and the bar makes great cocktails."
      },
      {
        id: 3,
        user: "Michael T.",
        date: "July 29, 2023",
        rating: 4,
        comment: "Clean, comfortable and convenient. The business center facilities were excellent and the staff was very helpful with all my requests. Would stay again on my next trip to Mumbai."
      }
    ]
  },
  {
    id: 4,
    name: "Himalayan Retreat Lodge",
    location: "Manali, Himachal Pradesh",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      "https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      "https://images.unsplash.com/photo-1604537466158-719b1972feb8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1469&q=80",
      "https://images.unsplash.com/photo-1587985064135-0366536eab42?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      "https://images.unsplash.com/photo-1455587734955-081b22074882?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    ],
    rating: 4.7,
    reviewCount: 728,
    price: 11499,
    category: "luxury",
    discount: 0,
    description: "Surrounded by snow-capped mountains and pine forests, this luxury lodge offers a peaceful escape in the heart of Himachal Pradesh. Built with local wood and stone, the property seamlessly blends with its natural surroundings. Guests can enjoy mountain views from every room, farm-to-table dining, and a range of outdoor activities.",
    address: "Old Manali Road, Manali, Himachal Pradesh, India",
    amenities: [
      "Free WiFi",
      "Mountain Views",
      "Spa and Wellness Center",
      "Restaurant",
      "Fireplace Lounge",
      "Hiking Trails",
      "Adventure Sports",
      "Organic Garden",
      "Yoga Classes",
      "Library",
      "Parking",
      "Pet Friendly"
    ],
    rooms: [
      {
        id: 1,
        name: "Mountain View Room",
        description: "Cozy room with spectacular mountain views and a private balcony.",
        price: 11499,
        capacity: 2,
        size: "40 m²",
        bedType: "Queen",
        image: "https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      },
      {
        id: 2,
        name: "Luxury Cottage",
        description: "Private cottage with a fireplace, sitting area, and panoramic views.",
        price: 17999,
        capacity: 2,
        size: "65 m²",
        bedType: "King",
        image: "https://images.unsplash.com/photo-1604537466158-719b1972feb8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1469&q=80",
      },
      {
        id: 3,
        name: "Family Suite",
        description: "Spacious suite with two bedrooms, perfect for families exploring the mountains.",
        price: 19999,
        capacity: 4,
        size: "80 m²",
        bedType: "1 King + 2 Singles",
        image: "https://images.unsplash.com/photo-1587985064135-0366536eab42?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      }
    ],
    reviews: [
      {
        id: 1,
        user: "Anand R.",
        date: "October 12, 2023",
        rating: 5,
        comment: "A magical mountain retreat! Waking up to the Himalayan views was incredible. The staff arranged wonderful hiking trips for us, and the food was fresh and delicious. Can't wait to return in winter for the snow."
      },
      {
        id: 2,
        user: "Lisa C.",
        date: "September 24, 2023",
        rating: 4,
        comment: "Beautiful property with excellent service. Our cottage was very comfortable and well-heated. The yoga classes with mountain views were special. Only drawback was the occasionally spotty WiFi, but that's expected in the mountains."
      },
      {
        id: 3,
        user: "Karan S.",
        date: "August 30, 2023",
        rating: 5,
        comment: "Perfect mountain getaway. The lodge arranged everything for us - from airport pickup to adventure activities. The food was exceptional with many local Himachali dishes. The evening bonfire with local music was a highlight."
      }
    ]
  }
];

// Export this data so it can be used in the HotelDetail component
export { featuredHotels };

const FeaturedHotels = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Featured Hotels</h2>
          <Link to="/hotels" className="text-brand-purple hover:underline font-medium">
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredHotels.map((hotel) => (
            <div
              key={hotel.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              {/* Hotel Image */}
              <div className="relative">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-48 object-cover"
                />
                {hotel.discount > 0 && (
                  <Badge className="absolute top-3 left-3 bg-hotel-luxury text-white">
                    {hotel.discount}% OFF
                  </Badge>
                )}
                {hotel.category === "luxury" && (
                  <Badge className="absolute top-3 right-3 bg-hotel-luxury text-white">
                    Luxury
                  </Badge>
                )}
                {hotel.category === "standard" && (
                  <Badge className="absolute top-3 right-3 bg-hotel-standard text-white">
                    Standard
                  </Badge>
                )}
                {hotel.category === "budget" && (
                  <Badge className="absolute top-3 right-3 bg-hotel-budget text-white">
                    Budget
                  </Badge>
                )}
              </div>

              {/* Hotel Content */}
              <div className="p-4">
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

                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <IndianRupee className="h-4 w-4" />
                    <span className="text-lg font-bold text-gray-900 ml-1">
                      {hotel.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-gray-500 text-sm"> / night</span>
                  </div>
                  <Link to={`/hotels/${hotel.id}`}>
                    <Button variant="outline" size="sm" className="text-brand-purple border-brand-purple hover:bg-brand-purple-light">
                      View
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedHotels;
