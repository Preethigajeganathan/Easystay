
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, Hotel, CreditCard, LineChart, Settings, 
  Plus, Search, Filter, MoreHorizontal, ShieldCheck 
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

const AdminDashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  // Mock data for admin dashboard
  const stats = [
    { title: "Total Users", value: "4,289", icon: Users, change: "+15%" },
    { title: "Total Hotels", value: "782", icon: Hotel, change: "+9%" },
    { title: "Revenue", value: "₹38.4L", icon: CreditCard, change: "+23%" },
    { title: "Bookings", value: "12,721", icon: LineChart, change: "+19%" },
  ];
  
  const recentHotels = [
    { id: "H10045", name: "Madurai Grand Hotel", location: "Madurai, Tamil Nadu", owner: "Priya Ravichandran", status: "approved" },
    { id: "H10046", name: "Tirunelveli Heritage", location: "Tirunelveli, Tamil Nadu", owner: "Anand Kumar", status: "pending" },
    { id: "H10047", name: "Salem City Hotel", location: "Salem, Tamil Nadu", owner: "Deepak Sundar", status: "approved" },
    { id: "H10048", name: "Thanjavur Palace", location: "Thanjavur, Tamil Nadu", owner: "Lakshmi Natarajan", status: "rejected" },
  ];
  
  const recentUsers = [
    { id: "U2001", name: "Saravanan Raj", email: "saravanan@example.com", registered: "2025-03-15", bookings: 8 },
    { id: "U2002", name: "Meena Kumari", email: "meena@example.com", registered: "2025-04-02", bookings: 3 },
    { id: "U2003", name: "Karthik Subramaniam", email: "karthik@example.com", registered: "2025-04-08", bookings: 0 },
    { id: "U2004", name: "Divya Shankar", email: "divya@example.com", registered: "2025-04-12", bookings: 1 },
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" /> Filters
          </Button>
          <Button size="sm">
            <ShieldCheck className="mr-2 h-4 w-4" /> Admin Settings
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                  <h2 className="text-3xl font-bold mt-1">{stat.value}</h2>
                </div>
                <div className="bg-gray-100 p-2 rounded-full">
                  <stat.icon className="h-5 w-5 text-gray-700" />
                </div>
              </div>
              <p className="text-xs font-medium text-green-600 mt-2">
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Tabs defaultValue="hotels" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-4">
          <TabsTrigger value="hotels">Hotels</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="hotels" className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Hotel Management</CardTitle>
                  <CardDescription>Manage hotel properties and listings</CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" /> Add Hotel
                </Button>
              </div>
              <div className="mt-2 relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Search hotels..."
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="grid grid-cols-12 p-3 bg-gray-50 border-b text-sm font-medium">
                  <div className="col-span-1">ID</div>
                  <div className="col-span-3">Hotel Name</div>
                  <div className="col-span-3">Location</div>
                  <div className="col-span-3">Owner</div>
                  <div className="col-span-1">Status</div>
                  <div className="col-span-1"></div>
                </div>
                
                {recentHotels.map((hotel) => (
                  <div key={hotel.id} className="grid grid-cols-12 p-3 border-b text-sm items-center">
                    <div className="col-span-1 text-gray-500">{hotel.id}</div>
                    <div className="col-span-3 font-medium">{hotel.name}</div>
                    <div className="col-span-3">{hotel.location}</div>
                    <div className="col-span-3">{hotel.owner}</div>
                    <div className="col-span-1">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        hotel.status === 'approved' ? 'bg-green-100 text-green-800' :
                        hotel.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {hotel.status}
                      </span>
                    </div>
                    <div className="col-span-1 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Edit Hotel</DropdownMenuItem>
                          <DropdownMenuItem>Approve</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">Remove</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-center mt-4">
                <Button variant="outline" size="sm">Load More</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>Manage user accounts and permissions</CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" /> Add User
                </Button>
              </div>
              <div className="mt-2 relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Search users..."
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="grid grid-cols-12 p-3 bg-gray-50 border-b text-sm font-medium">
                  <div className="col-span-1">ID</div>
                  <div className="col-span-3">Name</div>
                  <div className="col-span-4">Email</div>
                  <div className="col-span-2">Registered</div>
                  <div className="col-span-1">Bookings</div>
                  <div className="col-span-1"></div>
                </div>
                
                {recentUsers.map((user) => (
                  <div key={user.id} className="grid grid-cols-12 p-3 border-b text-sm items-center">
                    <div className="col-span-1 text-gray-500">{user.id}</div>
                    <div className="col-span-3 font-medium">{user.name}</div>
                    <div className="col-span-4">{user.email}</div>
                    <div className="col-span-2">{formatDate(user.registered)}</div>
                    <div className="col-span-1">{user.bookings}</div>
                    <div className="col-span-1 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>Edit User</DropdownMenuItem>
                          <DropdownMenuItem>View Bookings</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">Deactivate</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-center mt-4">
                <Button variant="outline" size="sm">Load More</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bookings">
          <Card>
            <CardHeader>
              <CardTitle>Booking Management</CardTitle>
              <CardDescription>Track and manage all hotel bookings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-10 text-gray-500">
                <LineChart className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">Booking Analytics</h3>
                <p className="max-w-sm mx-auto mb-4">
                  This section will display detailed booking analytics and management tools.
                </p>
                <Button>View Bookings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Admin Settings</CardTitle>
              <CardDescription>Configure system settings and permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-10 text-gray-500">
                <Settings className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">System Configuration</h3>
                <p className="max-w-sm mx-auto mb-4">
                  This section will provide access to system settings, user roles, and global configurations.
                </p>
                <Button>Open Settings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;
