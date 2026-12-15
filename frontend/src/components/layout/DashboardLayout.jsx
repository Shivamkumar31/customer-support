import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[245px_1fr]">
      <Sidebar />
      <main className="mx-auto w-full min-w-0 max-w-6xl space-y-6 p-4 md:p-9">
        <Outlet />
      </main>
    </div>
  );
}
