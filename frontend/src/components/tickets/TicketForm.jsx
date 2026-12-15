export default function TicketForm({ submit, busy }) {
  return (
    <form onSubmit={submit} className="panel max-w-2xl space-y-5">
      <label>Subject<input name="subject" required maxLength={120} /></label>

      <div className="grid grid-cols-2 gap-4">
        <label>
          Category
          <select name="category">
            <option>Booking</option>
            <option>Payment</option>
            <option>Technical</option>
            <option>Other</option>
          </select>
        </label>

        <label>
          Priority
          <select name="priority" defaultValue="Medium">
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
      </div>

      <label>
        Description
        <textarea name="description" rows={6} required maxLength={3000}
          placeholder="What happened? Include any relevant booking reference." />
      </label>

      <button className="primary" disabled={busy}>Submit ticket</button>
    </form>
  );
}
