import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Signup() {
  const { register } = useAuth();
  const nav = useNavigate();

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  function update(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      await register(form);
      nav("/", { replace: true });
    } catch (err) {
      setError(err?.message || "Signup failed.");
    }
  }

  return (
    <div className="pt-24 px-6 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-6">Sign Up</h1>

      {error && <div className="mb-4 text-red-400">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
          name="first_name" value={form.first_name} onChange={update} placeholder="First name" />
        <input className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
          name="last_name" value={form.last_name} onChange={update} placeholder="Last name" />
        <input className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
          name="email" value={form.email} onChange={update} placeholder="Email" />
        <input className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
          type="password" name="password" value={form.password} onChange={update} placeholder="Password" />

        <button className="w-full rounded-xl bg-white/10 hover:bg-white/20 p-3 font-semibold">
          Create Account
        </button>
      </form>

      <p className="mt-4 text-sm text-white/70">
        Already have an account? <Link className="underline" to="/login">Login</Link>
      </p>
    </div>
  );
}
