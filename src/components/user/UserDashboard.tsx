import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Clock, Calendar, MapPin, CreditCard, User, Heart, MessageSquare, CalendarX, Wallet } from "lucide-react";

const cancellationPolicyInfo = {
  title: "Cancellation & Refund Policy",
  lines: [
    "• Free cancellation for up to 24 hours before check-in.",
    "• If you cancel within 24 hours before check-in, a one night's charge will be deducted.",
    "• Refunds will be processed within 5-7 business days to your original payment method.",
  ],
};

const UserDashboard = () => {
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+91 9876543210",
    bookings: [
      {
        id: "BK12345",
        hotelName: "Luxury Palace Hotel",
        location: "Chennai, Tamil Nadu",
        checkIn: "2025-05-01",
        checkOut: "2025-05-03",
        status: "upcoming",
        totalAmount: "₹15,000",
        roomType: "Deluxe Suite",
      },
      {
        id: "BK12344",
        hotelName: "Beach Resort",
        location: "Mamallapuram, Tamil Nadu",
        checkIn: "2025-04-10",
        checkOut: "2025-04-12",
        status: "completed",
        totalAmount: "₹18,500",
        roomType: "Ocean View Room",
      },
    ],
    savedHotels: [
      {
        id: "H1001",
        name: "Grand Chennai Hotel",
        location: "Chennai, Tamil Nadu",
        price: "₹7,500",
        image: "/placeholder.svg",
      },
      {
        id: "H1002",
        name: "Coimbatore Luxury Inn",
        location: "Coimbatore, Tamil Nadu",
        price: "₹5,800",
        image: "/placeholder.svg",
      },
    ],
  });

  const [cancelledIds, setCancelledIds] = useState<string[]>([]);
  const [showPolicyFor, setShowPolicyFor] = useState<string | null>(null);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const handleCancelBooking = (bookingId: string) => {
    setCancelledIds((prev) => [...prev, bookingId]);
    setShowPolicyFor(bookingId);
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Welcome, {user.name}</h1>
      
      <Tabs defaultValue="bookings" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="saved">Saved Hotels</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>

        <TabsContent value="bookings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Bookings</CardTitle>
              <CardDescription>Manage your upcoming and past hotel stays</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {user.bookings.map((booking) => {
                  const isCancelled = cancelledIds.includes(booking.id);
                  return (
                    <div 
                      key={booking.id} 
                      className={`border rounded-lg p-4 hover:shadow-md transition-shadow relative ${
                        isCancelled ? "opacity-70" : ""
                      }`}
                    >
                      <div className="flex justify-between flex-wrap gap-2 mb-2">
                        <h3 className="font-bold text-lg">{booking.hotelName}</h3>
                        {isCancelled ? (
                          <span className="text-sm px-2 py-1 rounded-full bg-gray-200 text-gray-500 flex items-center gap-1">
                            <CalendarX size={16} className="mr-1" /> Cancelled
                          </span>
                        ) : (
                          <span className={`text-sm px-2 py-1 rounded-full ${
                            booking.status === "upcoming" 
                              ? "bg-blue-100 text-blue-800" 
                              : "bg-green-100 text-green-800"
                          }`}>
                            {booking.status === "upcoming" ? "Upcoming" : "Completed"}
                          </span>
                        )}
                      </div>
                      
                      <div className="text-gray-500 text-sm flex items-center gap-1 mb-1">
                        <MapPin size={16} /> {booking.location}
                      </div>
                      
                      <div className="flex flex-wrap gap-x-6 gap-y-1 my-3">
                        <div className="flex items-center text-sm gap-1">
                          <Calendar size={16} className="text-gray-500" /> 
                          <span>Check-in: {formatDate(booking.checkIn)}</span>
                        </div>
                        <div className="flex items-center text-sm gap-1">
                          <Clock size={16} className="text-gray-500" /> 
                          <span>Check-out: {formatDate(booking.checkOut)}</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center mt-3 flex-wrap gap-2">
                        <div>
                          <span className="text-sm text-gray-500">Booking ID: {booking.id}</span>
                          <div className="font-bold">{booking.totalAmount}</div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">View Details</Button>
                          {booking.status === "upcoming" && !isCancelled && (
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleCancelBooking(booking.id)}
                            >
                              <CalendarX size={16} className="mr-1" />
                              Cancel Booking
                            </Button>
                          )}
                        </div>
                      </div>

                      {showPolicyFor === booking.id && isCancelled && (
                        <div className="mt-6 border rounded-lg bg-blue-50 p-4">
                          <div className="flex items-center mb-2 gap-2 text-blue-900 font-semibold">
                            <Wallet size={18} />
                            {cancellationPolicyInfo.title}
                          </div>
                          <ul className="list-disc text-sm text-blue-900 pl-6">
                            {cancellationPolicyInfo.lines.map((line, i) => (
                              <li key={i}>{line}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="saved" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Saved Hotels</CardTitle>
              <CardDescription>Hotels you've saved for future bookings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {user.savedHotels.map((hotel) => (
                  <div key={hotel.id} className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <div className="bg-gray-200 h-40 relative">
                      <img 
                        src={hotel.image} 
                        alt={hotel.name} 
                        className="w-full h-full object-cover"
                      />
                      <button className="absolute top-2 right-2 bg-white p-1.5 rounded-full">
                        <Heart size={18} className="text-red-500" fill="red" />
                      </button>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold">{hotel.name}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mb-2">
                        <MapPin size={14} /> {hotel.location}
                      </p>
                      <div className="flex justify-between items-center mt-2">
                        <span className="font-bold">{hotel.price} <span className="text-sm font-normal text-gray-500">per night</span></span>
                        <Button size="sm">View Hotel</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Profile</CardTitle>
              <CardDescription>Manage your personal information and preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" value={user.name} readOnly />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={user.email} readOnly />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" value={user.phone} readOnly />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <Label>Account Options</Label>
                    <div className="space-y-2">
                      <Button className="w-full justify-start" variant="outline">
                        <User className="mr-2 h-4 w-4" /> Edit Profile
                      </Button>
                      <Button className="w-full justify-start" variant="outline">
                        <CreditCard className="mr-2 h-4 w-4" /> Payment Methods
                      </Button>
                      <Button className="w-full justify-start" variant="outline">
                        <MessageSquare className="mr-2 h-4 w-4" /> Support
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-1.5 mt-4">
                    <Label>Preferences</Label>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="emailNotifs" />
                        <Label htmlFor="emailNotifs">Email notifications</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="smsNotifs" />
                        <Label htmlFor="smsNotifs">SMS notifications</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="marketing" />
                        <Label htmlFor="marketing">Marketing emails</Label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default UserDashboard;
