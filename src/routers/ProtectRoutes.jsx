import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAppContext } from "../context/AppContext";

const ProtectRoutes = ({ children }) => {
  const { user } = useAppContext();

  if (!user) {
    toast.error("Access denied. Kindly log in first.");
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectRoutes;
