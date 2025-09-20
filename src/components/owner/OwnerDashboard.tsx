
import { useState } from "react";
import { 
  BarChart,
  Building,
  Calendar,
  CreditCard,
  IndianRupee,
  Home,
  MessageSquare,
  Settings,
  Star,
  Users,
  Edit,
  Mail
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";

const OwnerDashboard = () => {
  const [hotelCount] = useState(3);
  const [totalBookings] = useState(128);
  const [revenue] = useState(4250000);
  const [occupancyRate] = useState(78);
  const [activeTab, setActiveTab] = useState("bookings");

  const handleInboxOpen = () => {
    toast({
      title: "Message Center",
      description: "Opening inbox with 5 unread messages",
    });
  };

  const handleEditProperties = () => {
    toast({
      title: "Edit Properties",
      description: "Opening property editor",
    });
  };

  const handleManagePricing = () => {
    toast({
      title: "Pricing Management",
      description: "Opening pricing manager",
    });
  };

  const handleAccountSettings = () => {
    toast({
      title: "Account Settings",
      description: "Opening account settings",
    });
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Hotel Owner Dashboard</h1>
      
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Properties</CardTitle>
            <Building className="h-5 w-5 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{hotelCount}</div>
            <p className="text-sm text-muted-foreground mt-1">
              Active hotels and resorts
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Bookings</CardTitle>
            <Calendar className="h-5 w-5 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalBookings}</div>
            <p className="text-sm text-muted-foreground mt-1">
              <span className="text-green-500 font-medium">+12%</span> from last month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Revenue</CardTitle>
            <IndianRupee className="h-5 w-5 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">₹{revenue.toLocaleString('en-IN')}</div>
            <p className="text-sm text-muted-foreground mt-1">
              <span className="text-green-500 font-medium">+8%</span> from last month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Occupancy Rate</CardTitle>
            <Users className="h-5 w-5 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{occupancyRate}%</div>
            <Progress value={occupancyRate} className="h-2 mt-2" />
          </CardContent>
        </Card>
      </div>
      
      {/* Tabs Section */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
        <TabsList className="mb-6 grid grid-cols-2 md:grid-cols-5 h-auto gap-4">
          <TabsTrigger value="bookings" className="py-2">Bookings</TabsTrigger>
          <TabsTrigger value="reviews" className="py-2">Reviews</TabsTrigger>
          <TabsTrigger value="promotions" className="py-2">Promotions</TabsTrigger>
          <TabsTrigger value="messages" className="py-2">Messages</TabsTrigger>
          <TabsTrigger value="analytics" className="py-2">Analytics</TabsTrigger>
        </TabsList>
        
        <TabsContent value="bookings">
          <Card>
            <CardHeader>
              <CardTitle>Recent Bookings</CardTitle>
              <CardDescription>View and manage your latest bookings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((booking) => (
                  <div key={booking} className="flex justify-between items-center p-4 border rounded-lg hover:bg-gray-50">
                    <div>
                      <h4 className="font-medium">Booking #{1000 + booking}</h4>
                      <div className="text-sm text-gray-500">
                        {`${new Date().toLocaleDateString()} - ${new Date(new Date().setDate(new Date().getDate() + 3)).toLocaleDateString()}`}
                      </div>
                      <div className="flex items-center mt-1 text-sm text-gray-700">
                        <Users className="h-4 w-4 mr-1" /> {Math.floor(Math.random() * 3) + 1} guests
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium flex items-center">
                        <IndianRupee className="h-3 w-3" />
                        {((Math.floor(Math.random() * 5) + 1) * 5000).toLocaleString('en-IN')}
                      </div>
                      <div className={`text-sm ${booking % 3 === 0 ? 'text-amber-600' : booking % 2 === 0 ? 'text-green-600' : 'text-brand-purple'}`}>
                        {booking % 3 === 0 ? 'Pending' : booking % 2 === 0 ? 'Confirmed' : 'Completed'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">View All Bookings</Button>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="reviews">
          <Card>
            <CardHeader>
              <CardTitle>Latest Reviews</CardTitle>
              <CardDescription>Monitor and respond to guest feedback</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3].map((review) => (
                  <div key={review} className="border rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <div className="font-medium">Guest {review}</div>
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${i < 5 - (review % 2) ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm mb-3">
                      {review === 1 
                        ? "Excellent stay! The staff was very friendly and helpful. Room was clean and comfortable." 
                        : review === 2 
                        ? "Good location and amenities. The breakfast could be improved a bit, but overall a pleasant experience." 
                        : "Decent hotel but a bit overpriced for what you get. Great location though."}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">
                        {new Date(new Date().setDate(new Date().getDate() - review * 2)).toLocaleDateString()}
                      </span>
                      <Button variant="ghost" size="sm" className="text-brand-purple hover:text-brand-purple-dark">
                        Reply
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">View All Reviews</Button>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="promotions">
          <Card>
            <CardHeader>
              <CardTitle>Current Promotions</CardTitle>
              <CardDescription>Manage and create special offers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2].map((promo) => (
                  <div key={promo} className="border rounded-lg p-4">
                    <div className="font-medium mb-1">
                      {promo === 1 ? "Summer Special" : "Weekend Getaway"}
                    </div>
                    <p className="text-sm text-gray-700 mb-2">
                      {promo === 1 
                        ? "15% off on all bookings during summer months" 
                        : "Book 2 nights, get 1 night free for weekend stays"}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">
                        Expires: {new Date(new Date().setDate(new Date().getDate() + promo * 30)).toLocaleDateString()}
                      </span>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="text-brand-purple hover:text-brand-purple-dark">
                          Edit
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700">
                          End Early
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4 bg-brand-purple hover:bg-brand-purple-dark">Create New Promotion</Button>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="messages">
          <Card>
            <CardHeader>
              <CardTitle>Recent Messages</CardTitle>
              <CardDescription>Communications from guests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3].map((message) => (
                  <div key={message} className={`flex gap-4 p-4 border rounded-lg ${message === 1 ? 'bg-brand-purple-light border-brand-purple' : 'hover:bg-gray-50'}`}>
                    <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                      <span className="text-gray-600 font-medium">G{message}</span>
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between mb-1">
                        <h4 className="font-medium">Guest {message}</h4>
                        <span className="text-xs text-gray-500">{message === 1 ? '10 min ago' : message === 2 ? '2 hours ago' : '1 day ago'}</span>
                      </div>
                      <p className="text-sm text-gray-700 line-clamp-2">
                        {message === 1 
                          ? "Hello, I'd like to request a late checkout for my stay this weekend if possible." 
                          : message === 2 
                          ? "Do you offer airport transportation services? If so, what is the cost?" 
                          : "Is it possible to have a crib in the room? We're traveling with our 1-year-old."}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4" onClick={handleInboxOpen}>View All Messages</Button>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>Performance Overview</CardTitle>
              <CardDescription>Booking and revenue trends</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px] flex items-center justify-center">
              <div className="text-center">
                <BarChart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Analytics Dashboard</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Detailed analytics charts and reports will be displayed here, showing booking trends, revenue, and occupancy rates over time.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Manage Listings</CardTitle>
            <Home className="h-5 w-5 text-gray-500" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">Update your property details, photos, and availability</p>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full" onClick={handleEditProperties}>Edit Properties</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Property Management</DialogTitle>
                  <DialogDescription>
                    Update your property details, amenities, and availability.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="border rounded-lg p-4 flex justify-between items-center hover:bg-gray-50 cursor-pointer">
                    <div>
                      <h4 className="font-medium">Grand Hotel Mumbai</h4>
                      <p className="text-sm text-gray-500">Mumbai, Maharashtra</p>
                    </div>
                    <Button size="sm" variant="outline"><Edit className="h-4 w-4 mr-2" /> Edit</Button>
                  </div>
                  <div className="border rounded-lg p-4 flex justify-between items-center hover:bg-gray-50 cursor-pointer">
                    <div>
                      <h4 className="font-medium">Sunset Beach Resort</h4>
                      <p className="text-sm text-gray-500">Goa</p>
                    </div>
                    <Button size="sm" variant="outline"><Edit className="h-4 w-4 mr-2" /> Edit</Button>
                  </div>
                  <div className="border rounded-lg p-4 flex justify-between items-center hover:bg-gray-50 cursor-pointer">
                    <div>
                      <h4 className="font-medium">Hill View Cottage</h4>
                      <p className="text-sm text-gray-500">Ooty, Tamil Nadu</p>
                    </div>
                    <Button size="sm" variant="outline"><Edit className="h-4 w-4 mr-2" /> Edit</Button>
                  </div>
                </div>
                <Button className="w-full">Add New Property</Button>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pricing Management</CardTitle>
            <CreditCard className="h-5 w-5 text-gray-500" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">Adjust rates, set special pricing, and manage discounts</p>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full" onClick={handleManagePricing}>Manage Pricing</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Pricing Management</DialogTitle>
                  <DialogDescription>
                    Adjust rates, set seasonal pricing, and manage discounts.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                    <h4 className="font-medium">Base Pricing</h4>
                    <p className="text-sm text-gray-500 mb-2">Set your standard nightly rates</p>
                    <div className="flex items-center text-sm">
                      <span className="font-medium mr-2">Current base rate:</span>
                      <span className="flex items-center text-brand-purple">
                        <IndianRupee className="h-3 w-3 mr-1" />
                        8,500 - 12,000 / night
                      </span>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                    <h4 className="font-medium">Seasonal Pricing</h4>
                    <p className="text-sm text-gray-500 mb-2">Adjust rates for high and low seasons</p>
                    <div className="flex items-center text-sm">
                      <span className="font-medium mr-2">Peak season adjustment:</span>
                      <span className="text-green-600">+20%</span>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                    <h4 className="font-medium">Discounts & Offers</h4>
                    <p className="text-sm text-gray-500 mb-2">Create special deals and promotional rates</p>
                    <div className="flex items-center text-sm">
                      <span className="font-medium mr-2">Active offers:</span>
                      <span>2</span>
                    </div>
                  </div>
                </div>
                <Button className="w-full">Save Changes</Button>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Message Center</CardTitle>
            <MessageSquare className="h-5 w-5 text-gray-500" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">Communicate with guests and manage inquiries</p>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full" onClick={handleInboxOpen}>Open Inbox</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Message Center</DialogTitle>
                  <DialogDescription>
                    Manage all guest communications in one place.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="border rounded-lg p-4 bg-brand-purple-light border-brand-purple">
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                        <span className="text-gray-600 font-medium">RM</span>
                      </div>
                      <div>
                        <div className="flex items-center mb-1">
                          <h4 className="font-medium">Rahul Mehta</h4>
                          <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full ml-2">New</span>
                        </div>
                        <p className="text-sm text-gray-700">
                          Hello, I'd like to request a late checkout for my stay this weekend if possible.
                        </p>
                        <div className="flex justify-between mt-2">
                          <span className="text-xs text-gray-500">10 min ago</span>
                          <Button size="sm" variant="outline" className="h-6"><Mail className="h-3 w-3 mr-1" /> Reply</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                        <span className="text-gray-600 font-medium">SP</span>
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Sunita Patel</h4>
                        <p className="text-sm text-gray-700">
                          Do you offer airport transportation services? If so, what is the cost?
                        </p>
                        <div className="flex justify-between mt-2">
                          <span className="text-xs text-gray-500">2 hours ago</span>
                          <Button size="sm" variant="outline" className="h-6"><Mail className="h-3 w-3 mr-1" /> Reply</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <Button className="w-full">View All Messages</Button>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Account Settings</CardTitle>
            <Settings className="h-5 w-5 text-gray-500" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">Manage your profile, notifications, and payment methods</p>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full" onClick={handleAccountSettings}>Settings</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Account Settings</DialogTitle>
                  <DialogDescription>
                    Manage your profile, notifications, and payment preferences.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                    <h4 className="font-medium">Profile Information</h4>
                    <p className="text-sm text-gray-500">Update your personal and business details</p>
                  </div>
                  <div className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                    <h4 className="font-medium">Notification Preferences</h4>
                    <p className="text-sm text-gray-500">Manage email and app notifications</p>
                  </div>
                  <div className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                    <h4 className="font-medium">Payment Methods</h4>
                    <p className="text-sm text-gray-500">Manage how you receive payments</p>
                  </div>
                  <div className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                    <h4 className="font-medium">Security</h4>
                    <p className="text-sm text-gray-500">Change password and security settings</p>
                  </div>
                </div>
                <Button className="w-full">Save Changes</Button>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OwnerDashboard;
