import { NavLink } from "react-router-dom";
import { Inbox, Users, Plus, LogOut } from "lucide-react";
import Logo from "../common/Logo";
import NotificationBell from "../notifications/NotificationBell";
import useAuth from "../../hooks/useAuth";

export default function Sidebar() {
  const { user, signOut } = useAuth();

  return (
    <aside className="flex flex-col gap-6 bg-slate-950 p-5 text-white">
      <Logo />
      <nav className="flex flex-wrap gap-2 text-sm lg:flex-col
        [&_a]:flex [&_a]:items-center [&_a]:gap-2 [&_a]:rounded-xl [&_a]:p-3
        [&_a.active]:bg-teal-900 [&_a:hover]:bg-slate-800">
        <NavLink to={"/" + user.role}><Inbox size={18} /> Inbox</NavLink>
        {user.role === "customer" && <NavLink to="/new"><Plus size={18} /> New ticket</NavLink>}
        {user.role === "admin" && <NavLink to="/agents"><Users size={18} /> Agents</NavLink>}
        {user.role !== "admin" && <NotificationBell />}
      </nav>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-800 pt-4">
        <div className="min-w-0">
          <p className="truncate font-medium">{user.name}</p>
          <p className="text-xs capitalize text-teal-300">{user.role}</p>
        </div>
        <button onClick={signOut} aria-label="Sign out" title="Sign out"><LogOut size={19} /></button>
      </div>
    </aside>
  );
}
