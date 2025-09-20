import { initializeApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs 
} from "firebase/firestore";

// Firebase configuration - replace with your actual config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// User interface (same as in mongodbService)
interface User {
  email: string;
  password: string;
  fullName?: string;
  isOwner?: boolean;
  isAdmin?: boolean;
  isLoggedIn?: boolean;
}

// Mock service for development and backward compatibility
class FirebaseService {
  // We'll keep a local users array for development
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

  async registerUser(user: User): Promise<boolean> {
    console.warn("WARNING: Using deprecated Firebase service. Please update to MongoDB.");
    
    try {
      // Check if user already exists in our local array
      const existingUser = this.users.find(u => u.email === user.email);
      if (existingUser) {
        return false;
      }

      // For development, add to local array
      this.users.push(user);
      console.log("User registered with Firebase service:", user.email);
      return true;
    } catch (error) {
      console.error("Error registering user:", error);
      return false;
    }
  }

  async loginUser(email: string, password: string): Promise<User | null> {
    console.warn("WARNING: Using deprecated Firebase service. Please update to MongoDB.");
    
    try {
      console.log("Attempting to login with Firebase service:", email);
      console.log("Available users:", this.users.map(u => u.email));
      
      // In development, check local array
      const user = this.users.find(u => u.email === email && u.password === password);
      
      if (user) {
        console.log("User logged in with Firebase service:", email);
        return user;
      }
      
      return null;
    } catch (error) {
      console.error("Error logging in:", error);
      return null;
    }
  }
}

export const firebaseService = new FirebaseService();
