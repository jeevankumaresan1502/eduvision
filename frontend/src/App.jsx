import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Library from "./pages/Library.jsx";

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
