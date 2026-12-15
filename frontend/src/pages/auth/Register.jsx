import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthLayout from "../../components/layout/AuthLayout";
import AccountFields from "../../components/common/AccountFields";
import useSubmit from "../../hooks/useSubmit";
import { register } from "../../services/authService";

export default function Register() {
  const navigate = useNavigate();
  const { busy, submit } = useSubmit(async fields => {
    await register(fields);
    toast.success("Account ready. Sign in to continue.");
    navigate("/login");
  });

  return (
    <AuthLayout title="Create your account">
      <form onSubmit={submit} className="space-y-5">
        <AccountFields />
        <p className="muted">Use at least 8 characters for your password.</p>
        <button className="primary w-full" disabled={busy}>Register as customer</button>
      </form>
      <Link className="link block" to="/login">Back to sign in</Link>
    </AuthLayout>
  );
}
