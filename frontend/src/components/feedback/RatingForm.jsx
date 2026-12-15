import { rateTicket } from "../../services/feedbackService";
import useSocket from "../../hooks/useSocket";
import useSubmit from "../../hooks/useSubmit";

export default function RatingForm({ id }) {
  const { refresh } = useSocket();
  const { busy, submit } = useSubmit(async fields => {
    await rateTicket(id, fields);
    refresh();
  });

  return (
    <form onSubmit={submit} className="panel space-y-4">
      <h2>How was your support experience?</h2>
      <select name="rating" required defaultValue="" aria-label="Rating">
        <option value="">Choose a rating</option>
        {[5, 4, 3, 2, 1].map(n => <option value={n} key={n}>{n} / 5</option>)}
      </select>
      <textarea name="comment" maxLength={500} placeholder="Optional feedback" />
      <button className="primary" disabled={busy}>Submit and close ticket</button>
    </form>
  );
}
