const colors = {
  New: "bg-blue-50 text-blue-700",
  Open: "bg-teal-50 text-teal-800",
  Pending: "bg-amber-50 text-amber-800",
  Resolved: "bg-green-50 text-green-700",
  Closed: "bg-slate-100 text-slate-600"
};

export default function Badge({ status }) {
  return <span className={"rounded-full px-3 py-1 text-xs font-semibold " + colors[status]}>{status}</span>;
}
