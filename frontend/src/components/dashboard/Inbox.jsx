import { useState } from "react";
import { Link } from "react-router-dom";
import useData from "../../hooks/useData";
import useAuth from "../../hooks/useAuth";
import StatsCard from "./StatsCard";
import TicketTable from "../tickets/TicketTable";

export default function Inbox({ title }) {
  const { user } = useAuth();
  const { data, error } = useData("/tickets");
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");

  if (error || !data) return <p>{error || "Loading tickets…"}</p>;

  const active = data.filter(ticket => ["New", "Open", "Pending"].includes(ticket.status));
  const rows = data.filter(ticket => {
    const matches = status === "All" || ticket.status === status;
    return matches && ticket.subject.toLowerCase().includes(query.toLowerCase());
  });

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1>{title}</h1>
        {user.role === "customer" && <Link className="primary" to="/new">+ New ticket</Link>}
      </div>

      <div className="grid grid-cols-3 gap-2 md:gap-4">
        <StatsCard title="Total" count={data.length} />
        <StatsCard title="Active" count={active.length} />
        <StatsCard title="Solved" count={data.length - active.length} />
      </div>

      <div className="flex gap-3">
        <input placeholder="Search by subject" value={query} onChange={e => setQuery(e.target.value)} />
        <select className="max-w-32" aria-label="Status" onChange={e => setStatus(e.target.value)}>
          {["All", "New", "Open", "Pending", "Resolved", "Closed"].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      <TicketTable rows={rows} />
    </>
  );
}
