
// MongoDB service for frontend - connects to our Node.js/Express backend

interface User {
  email: string;
  password: string;
  fullName?: string;
  isOwner?: boolean;
  isAdmin?: boolean;
  isLoggedIn?: boolean;
}

class MongoDBService {
  private readonly API_URL = "http://localhost:5000/api";

  async registerUser(user: User): Promise<boolean> {
    try {
      const response = await fetch(`${this.API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Registration error:", errorData);
        return false;
      }

      console.log("User registered successfully with MongoDB");
      return true;
    } catch (error) {
      console.error("Error registering user with MongoDB:", error);
      return false;
    }
  }

  async loginUser(email: string, password: string): Promise<User | null> {
    try {
      console.log("Attempting to login with MongoDB:", email);
      
      const response = await fetch(`${this.API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        console.error("Login error:", response.statusText);
        return null;
      }

      const data = await response.json();
      console.log("User logged in with MongoDB:", email);
      
      // Convert the backend data to our frontend User format
      const user: User = {
        email: data.user.email,
        fullName: data.user.fullName,
        isOwner: data.user.isOwner,
        isAdmin: data.user.isAdmin,
        isLoggedIn: true
      };

      // Store the token for future authenticated requests
      localStorage.setItem("token", data.token);
      
      return user;
    } catch (error) {
      console.error("Error logging in with MongoDB:", error);
      return null;
    }
  }
  
  // Adding fallback local array for initial development - this will be removed once
  // the backend is fully operational
  private users: User[] = [
    // Pre-populate with admin and owner test accounts
    {
      email: "preethigajeganathan@gmail.com",
      password: "Ayyokadavuley",
      isAdmin: true,
      isLoggedIn: false
    },
    {
      email: "owner@easystay.com",
      password: "password",
      isOwner: true,
      isLoggedIn: false
    },
    // Add demo user account
    {
      email: "demo@easystay.com",
      password: "password",
      isLoggedIn: false
    }
  ];
  
  // Temporary local login method for development, will use backend method when ready
  async localLoginUser(email: string, password: string): Promise<User | null> {
    console.log("Falling back to local login:", email);
    console.log("Available users:", this.users.map(u => u.email));
    
    const user = this.users.find(u => u.email === email && u.password === password);
    
    if (user) {
      console.log("User found in local fallback data:", email);
      return user;
    }
    
    return null;
  }
}

export const mongoDBService = new MongoDBService();
