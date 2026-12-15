export default function AccountFields({ existing = false }) {
  return (
    <>
      {!existing && <label>Full name<input name="name" maxLength={60} required /></label>}

      <label>Email<input name="email" type="email" required /></label>

      <label>
        Password
        <input name="password" type="password" minLength={8}
          autoComplete={existing ? "current-password" : "new-password"} required />
      </label>
    </>
  );
}
