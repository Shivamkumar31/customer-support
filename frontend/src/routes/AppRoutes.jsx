import { Routes, Route, Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import ProtectedRoute from "./ProtectedRoute";
import RoleBasedRoute from "./RoleBasedRoute";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageAgents from "../pages/admin/ManageAgents";
import CustomerDashboard from "../pages/customer/CustomerDashboard";
import CreateTicket from "../pages/customer/CreateTicket";
import AgentDashboard from "../pages/agent/AgentDashboard";
import TicketDetails from "../components/tickets/TicketDetails";
import Notifications from "../pages/shared/Notifications";

export default function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Navigate to={"/" + user?.role} replace />} />
        <Route path="/tickets/:id" element={<TicketDetails />} />
        <Route path="/notifications" element={<Notifications />} />

        <Route element={<RoleBasedRoute role="admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/agents" element={<ManageAgents />} />
        </Route>

        <Route element={<RoleBasedRoute role="customer" />}>
          <Route path="/customer" element={<CustomerDashboard />} />
          <Route path="/new" element={<CreateTicket />} />
        </Route>

        <Route element={<RoleBasedRoute role="agent" />}>
          <Route path="/agent" element={<AgentDashboard />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
