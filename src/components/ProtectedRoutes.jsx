import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { adminContext } from "../store/CreateMasterContext";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, role } = useContext(adminContext);

  // Agar admin login nahi hai
  if (!isAuthenticated) {
    return <Navigate to="/admin-login" replace />;
  }

  // Agar role admin nahi hai
  if (role !== "admin") {
    return <Navigate to="/admin-login" replace />;
  }

  // Agar sab sahi hai, route allow karo
  return children;
};

export default ProtectedRoute;
