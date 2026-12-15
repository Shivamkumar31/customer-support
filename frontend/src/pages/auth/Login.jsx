import { Link } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import AccountFields from "../../components/common/AccountFields";
import useAuth from "../../hooks/useAuth";
import useSubmit from "../../hooks/useSubmit";
import { login } from "../../services/authService";

export default function Login() {
  const { signIn } = useAuth();
  const { busy, submit } = useSubmit(async fields => {
    const session = await login(fields);
    signIn(session);
  });

  return (
    <AuthLayout title="Welcome back">
      <form className="space-y-5" onSubmit={submit}>
        <AccountFields existing />
        <button className="primary w-full" disabled={busy}>Sign in</button>
      </form>
      <Link className="link block" to="/register">Create a customer account →</Link>
    </AuthLayout>
  );
}
