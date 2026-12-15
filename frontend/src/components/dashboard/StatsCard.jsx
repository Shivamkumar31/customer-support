export default function StatsCard({ title, count }) {
  return (
    <div className="panel">
      <p className="muted">{title}</p>
      <p className="mt-2 text-3xl font-bold text-teal-800">{count}</p>
    </div>
  );
}
