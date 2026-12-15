import { useState } from "react";
import toast from "react-hot-toast";

// Read the named fields of a form and prevent double clicks.
export default function useSubmit(action) {
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (busy) return;

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));

    try {
      setBusy(true);
      await action(fields);
      form.reset();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return { busy, submit };
}
