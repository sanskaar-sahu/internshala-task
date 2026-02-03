import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { API } from "./auth.utils";

const ProtectedRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await API.get("/users/get-user", {
          withCredentials: true,
        });
        setAuthorized(true);
      } catch {
        setAuthorized(false);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  if (loading) return <div className="text-white">Loading...</div>;

  return authorized ? children : <Navigate to="/signin" />;
};

export default ProtectedRoute;
