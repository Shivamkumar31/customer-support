import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { SocketProvider } from "../context/SocketContext";
import DashboardLayout from "../components/layout/DashboardLayout";

export default function ProtectedRoute() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;

  return (
    <SocketProvider>
      <DashboardLayout />
    </SocketProvider>
  );
}
