import useData from "../../hooks/useData";

export default function Feedback({ id }) {
  const { data, error } = useData("/tickets/" + id + "/feedback");

  if (!data) return <p>{error || "Loading feedback…"}</p>;

  return (
    <div className="panel break-words">
      <h2>Customer rating · {data.rating}/5</h2>
      <p>{data.comment}</p>
    </div>
  );
}
