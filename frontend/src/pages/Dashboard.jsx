import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Progress from "../components/Progress.jsx";
import { api } from "../api.js";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");
    api("/auth/me", { token })
      .then(setUser)
      .catch((err) => (err.status === 401 ? logout() : setError(err.message)));
  }, []);

  if (error) return <p className="text-red-400">{error}</p>;
  if (!user) return <p>Loading…</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
      <p className="mt-2 text-slate-400">{user.email}</p>
      <div className="mt-8 flex justify-center gap-4">
        <Link to="/library/school" className="rounded-lg bg-indigo-600 px-6 py-3">School</Link>
        <Link to="/library/college" className="rounded-lg bg-indigo-600 px-6 py-3">College</Link>
      </div>
      <Progress />
      <button onClick={logout} className="mt-8 rounded-lg border border-slate-600 px-6 py-2">Logout</button>
    </div>
  );
}
