import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api.js";

const input = "w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3";

export default function AuthPage({ isRegister = false }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    setError("");
    setBusy(true);
    try {
      if (isRegister) await api("/auth/register", { body: values });
      const { token } = await api("/auth/login", { body: values });
      localStorage.setItem("token", token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="w-full max-w-sm space-y-4">
      <h1 className="text-3xl font-bold">{isRegister ? "Create account" : "Login"}</h1>
      {isRegister && <input className={input} name="name" placeholder="Name" minLength={2} required />}
      <input className={input} name="email" type="email" placeholder="Email" required />
      <input className={input} name="password" type="password" placeholder="Password"
        minLength={isRegister ? 8 : undefined} required />
      {error && <p className="text-red-400">{error}</p>}
      <button disabled={busy} className="w-full rounded-lg bg-indigo-600 py-3 disabled:opacity-50">
        {busy ? "Please wait…" : isRegister ? "Register" : "Login"}
      </button>
      <Link className="block text-indigo-300" to={isRegister ? "/login" : "/register"}>
        {isRegister ? "I already have an account" : "Create an account"}
      </Link>
    </form>
  );
}
