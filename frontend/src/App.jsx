import { useEffect, useState } from "react";

export default function App() {
  const [status, setStatus] = useState("Checking backend…");

  useEffect(() => {
    fetch("/api/v1/health")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(() => setStatus("Backend connected"))
      .catch(() => setStatus("Backend not reachable. Start it, then refresh."));
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white grid place-items-center p-6 text-center">
      <div>
        <h1 className="text-5xl font-bold">EduVision AI</h1>
        <p className="mt-4 text-xl text-indigo-300">Learn Anything. Visualize Everything.</p>
        <p className="mt-10 rounded-full border border-slate-700 px-5 py-2">{status}</p>
      </div>
    </main>
  );
}
