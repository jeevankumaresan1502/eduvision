import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function Progress() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/progress", { token: localStorage.getItem("token") })
      .then(setRows).catch((err) => setError(err.message));
  }, []);

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold">My progress</h2>
      {error && <p className="text-red-400">{error}</p>}
      {rows?.length === 0 && <p className="text-slate-400">Take a quiz to see your score here.</p>}
      {rows?.map((row) => <p key={row.topic}>{row.topic}: best {row.score} / {row.total}</p>)}
    </div>
  );
}
