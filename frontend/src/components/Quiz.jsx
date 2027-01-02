import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function Quiz({ topicId }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/topics/${topicId}/quiz`).then(setQuestions).catch((err) => setError(err.message));
  }, [topicId]);

  async function submit() {
    setError("");
    try {
      setResult(await api(`/topics/${topicId}/quiz`, { body: { answers }, token: localStorage.getItem("token") }));
    } catch (err) {
      setError(err.status === 401 || err.status === 403 ? "Please log in again." : err.message);
    }
  }

  if (!questions.length) return error && <p className="text-red-400">{error}</p>;

  return (
    <div className="space-y-4 text-left">
      <h2 className="text-xl font-bold">Quiz</h2>
      {questions.map((q) => (
        <fieldset key={q.id} disabled={!!result}>
          <legend className="font-bold">{q.text}</legend>
          {q.options.map((option, index) => (
            <label key={option} className="block">
              <input type="radio" name={`q${q.id}`} className="mr-2"
                checked={answers[q.id] === index} onChange={() => setAnswers({ ...answers, [q.id]: index })} />
              {option}
            </label>
          ))}
          {result && <p className="text-indigo-300">Correct answer: {result.correct[q.id]}</p>}
        </fieldset>
      ))}
      {error && <p className="text-red-400">{error}</p>}
      {result ? (
        <div>
          <p className="text-lg">Score: {result.score} / {result.total}</p>
          <button onClick={() => { setResult(null); setAnswers({}); }} className="underline">Try again</button>
        </div>
      ) : (
        <button onClick={submit} disabled={Object.keys(answers).length < questions.length}
          className="rounded-lg bg-indigo-600 px-5 py-2 disabled:opacity-50">Check answers</button>
      )}
    </div>
  );
}
