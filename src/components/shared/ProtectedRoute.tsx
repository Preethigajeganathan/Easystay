
import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiresOwner?: boolean;
  requiresAdmin?: boolean;
}

const ProtectedRoute = ({ 
  children, 
  requiresOwner = false, 
  requiresAdmin = false 
}: ProtectedRouteProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState<{isOwner?: boolean, isAdmin?: boolean}>({});
  
  useEffect(() => {
    // Check user authentication status
    const user = localStorage.getItem("user");
    if (user) {
      const parsedUser = JSON.parse(user);
      if (parsedUser.isLoggedIn) {
        setIsAuthenticated(true);
        setUserRole({
          isOwner: parsedUser.isOwner || false,
          isAdmin: parsedUser.isAdmin || false
        });
      }
    }
    setIsLoading(false);
  }, []);
  
  if (isLoading) {
    // You could show a loading spinner here
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }
  
  if (!isAuthenticated) {
    // Redirect to login
    return <Navigate to="/login" replace />;
  }
  
  if (requiresOwner && !userRole.isOwner) {
    // Redirect to owner login if the route requires owner privileges
    return <Navigate to="/owner-login" replace />;
  }
  
  if (requiresAdmin && !userRole.isAdmin) {
    // Redirect to admin login if the route requires admin privileges
    return <Navigate to="/admin-login" replace />;
  }
  
  // User is authenticated and has the required role
  return <>{children}</>;
};

export default ProtectedRoute;
