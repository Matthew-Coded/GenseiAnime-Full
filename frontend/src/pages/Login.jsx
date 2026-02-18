import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import PageShell from "../components/PageShell";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      await login(email, password);
      nav(from, { replace: true });
    } catch (err) {
      setError(err?.message || "Login failed.");
    }
  }

  return (
    <PageShell>
      <div className="pt-24 px-6 max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-6">Login</h1>

        {error && <div className="mb-4 text-red-400">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          <input
            className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
          <button className="w-full rounded-xl bg-white/10 hover:bg-white/20 p-3 font-semibold">
            Sign In
          </button>
        </form>

        <p className="mt-4 text-sm text-white/70">
          No account?{" "}
          <Link className="underline" to="/signup">
            Sign up
          </Link>
        </p>
      </div>
    </PageShell>
  );
}
