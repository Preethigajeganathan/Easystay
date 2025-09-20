
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { firebaseService } from "@/services/firebaseService";
import { mongoDBService } from "@/services/mongodbService"; // Add MongoDB service as fallback

const OwnerLoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      // First try with Firebase service
      let user = await firebaseService.loginUser(email, password);
      
      // If not found in Firebase, try MongoDB service as fallback
      if (!user) {
        user = await mongoDBService.loginUser(email, password);
      }
      
      if (user && user.isOwner) {
        localStorage.setItem("user", JSON.stringify({ 
          email, 
          isLoggedIn: true,
          isOwner: true 
        }));
        
        toast({
          title: "Success",
          description: "You have successfully logged in as a hotel owner",
        });
        navigate("/dashboard");
      } else {
        toast({
          title: "Error",
          description: "Invalid email or password, or this is not an owner account",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "There was a problem logging in",
        variant: "destructive",
      });
      console.error("Owner login error:", error);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-xl shadow-md">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Hotel Owner Login</h2>
        <p className="text-gray-600 mt-2">Sign in to manage your hotel properties</p>
        <div className="mt-4 p-2 bg-blue-50 rounded-md">
          <p className="text-sm text-blue-700">
            Demo credentials: <br />
            Email: owner@easystay.com <br />
            Password: password
          </p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link to="/forgot-password" className="text-sm text-brand-purple hover:underline">
                Forgot password?
              </Link>
            </div>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox
              id="remember-me"
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(checked as boolean)}
            />
            <Label htmlFor="remember-me" className="text-sm cursor-pointer">
              Remember me for 30 days
            </Label>
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-brand-purple hover:bg-brand-purple-dark"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Sign in as Hotel Owner"}
          </Button>
        </div>
      </form>
      
      <p className="mt-8 text-center text-sm text-gray-600">
        Don't have an owner account?{" "}
        <Link to="/register-hotel" className="text-brand-purple hover:underline font-semibold">
          Register your property
        </Link>
      </p>
    </div>
  );
};

export default OwnerLoginForm;
