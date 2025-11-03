import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const { token, loading } = useContext(AuthContext);

  if (loading) return <div className="flex items-center justify-center py-20">Loading...</div>;

  return token ? children : <Navigate to="/login" replace />;
}
