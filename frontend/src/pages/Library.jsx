import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api.js";
import Explain from "../components/Explain.jsx";
import Quiz from "../components/Quiz.jsx";
import OhmsLaw from "../visuals/OhmsLaw.jsx";

const button = "w-full rounded-lg border border-slate-700 px-4 py-3 text-left hover:border-indigo-400";

export default function Library() {
  const { kind } = useParams();
  const [path, setPath] = useState([]);
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const current = path.at(-1);
  const isTopic = current?.type === "topic";

  useEffect(() => {
    let active = true;
    setItems(null);
    setError("");
    api(current ? `/nodes?parent_id=${current.id}` : "/nodes")
      .then((data) => {
        const hidden = kind === "school" ? "university" : "board";
        if (active) setItems(data.filter((node) => node.type !== hidden));
      })
      .catch((err) => active && setError(err.message));
    return () => { active = false; };
  }, [current?.id, kind]);

  return (
    <div className="w-full max-w-md space-y-4">
      <h1 className="text-3xl font-bold">{kind === "school" ? "School" : "College"} Library</h1>
      <p className="text-slate-400">{path.map((node) => node.name).join(" › ") || "Start by choosing your country"}</p>

      {error && <p className="text-red-400">{error}</p>}
      {!error && !items && <p>Loading…</p>}

      {isTopic ? (
        <div className="space-y-6">
          {current.name.includes("Ohm") && <OhmsLaw />}
          <Explain key={current.id} topicId={current.id} />
          <Quiz key={`quiz-${current.id}`} topicId={current.id} />
        </div>
      ) : (
        items?.map((node) => (
          <button key={node.id} className={button} onClick={() => setPath([...path, node])}>
            <span className="text-xs uppercase text-slate-500">{node.type}</span>
            <span className="block">{node.name}</span>
          </button>
        ))
      )}
      {!isTopic && items?.length === 0 && <p>No content here yet.</p>}

      <div className="flex justify-center gap-6 text-indigo-300">
        {path.length > 0 && <button onClick={() => setPath(path.slice(0, -1))}>← Back</button>}
        <Link to="/dashboard">Dashboard</Link>
      </div>
    </div>
  );
}
