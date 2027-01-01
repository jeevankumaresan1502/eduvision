import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import AuthPage from "./pages/AuthPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Library from "./pages/Library.jsx";

function Landing() {
  return (
    <div>
      <h1 className="text-5xl font-bold">EduVision AI</h1>
      <p className="mt-4 text-xl text-indigo-300">Learn Anything. Visualize Everything.</p>
      <div className="mt-10 flex justify-center gap-4">
        <Link to="/register" className="rounded-lg bg-indigo-600 px-6 py-3">Register</Link>
        <Link to="/login" className="rounded-lg border border-slate-600 px-6 py-3">Login</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <main className="min-h-screen bg-slate-950 text-white grid place-items-center p-6 text-center">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<AuthPage key="login" />} />
          <Route path="/register" element={<AuthPage key="register" isRegister />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/library/:kind" element={<Library />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
