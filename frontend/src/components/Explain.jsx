import { useState } from "react";
import { api } from "../api.js";

export default function Explain({ topicId }) {
  const [language, setLanguage] = useState("English");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function explain() {
    setText("");
    setError("");
    setBusy(true);
    try {
      const data = await api(`/topics/${topicId}/explain`, {
        body: { language }, token: localStorage.getItem("token"),
      });
      setText(data.content);
    } catch (err) {
      setError(err.status === 401 || err.status === 403 ? "Please log in again." : err.message);
    }
    setBusy(false);
  }

  return (
    <div className="space-y-3 text-left">
      <div className="flex gap-3">
        <select value={language} disabled={busy} onChange={(e) => { setLanguage(e.target.value); setText(""); }}
          className="rounded-lg bg-slate-900 border border-slate-700 px-3">
          <option>English</option><option>Tamil</option><option>Hindi</option>
        </select>
        <button onClick={explain} disabled={busy} className="rounded-lg bg-indigo-600 px-5 py-2 disabled:opacity-50">
          {busy ? "Thinking…" : "Explain with AI"}
        </button>
      </div>
      {error && <p className="text-red-400">{error}</p>}
      {text && <p className="whitespace-pre-wrap">{text}</p>}
      {text && <p className="text-xs text-slate-400">AI-generated. Check important facts with your textbook.</p>}
    </div>
  );
}
