import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute({ children }) {
  const { isLogged } = useAuth();

  if (!isLogged) {
    return <Navigate to="/" replace />;
  }

  return children;
}
