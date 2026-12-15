import { NavLink } from "react-router-dom";
import { Bell } from "lucide-react";
import useData from "../../hooks/useData";

export default function NotificationBell() {
  const { data } = useData("/notifications");
  const unread = data?.filter(item => !item.isRead).length || 0;

  return (
    <NavLink to="/notifications">
      <Bell size={18} /> Updates
      {unread > 0 && <span className="rounded-full bg-teal-700 px-2">{unread}</span>}
    </NavLink>
  );
}
