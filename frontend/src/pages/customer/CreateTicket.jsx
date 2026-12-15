import { useNavigate } from "react-router-dom";
import useSubmit from "../../hooks/useSubmit";
import { createTicket } from "../../services/ticketService";
import TicketForm from "../../components/tickets/TicketForm";

export default function CreateTicket() {
  const navigate = useNavigate();
  const { busy, submit } = useSubmit(async fields => {
    const ticket = await createTicket(fields);
    navigate("/tickets/" + ticket._id);
  });

  return (
    <>
      <h1>How can we help?</h1>
      <TicketForm busy={busy} submit={submit} />
    </>
  );
}
