import { Link } from "react-router-dom";
import OhmsLaw from "../visuals/OhmsLaw.jsx";

const grid = {
  backgroundColor: "#14213d",
  backgroundImage:
    "linear-gradient(#ffffff0d 1px, transparent 1px), linear-gradient(90deg, #ffffff0d 1px, transparent 1px)",
  backgroundSize: "32px 32px",
  fontFamily: "'Baloo Thambi 2', system-ui, sans-serif",
};

export default function Landing() {
  return (
    <div className="fixed inset-0 overflow-auto text-left" style={grid}>
      <style>{"@import url('https://fonts.googleapis.com/css2?family=Baloo+Thambi+2:wght@400;700&display=swap');"}</style>
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-6">
        <span className="text-2xl font-bold">EduVision AI</span>
        <Link to="/login" className="underline underline-offset-4">Login</Link>
      </nav>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-8 lg:grid-cols-2">
        <div>
          <h1 className="text-5xl font-bold leading-tight sm:text-6xl">Move it. Watch it. Understand it.</h1>
          <p className="mt-5 max-w-md text-xl text-slate-300">
            School and college topics you can play with. Try the circuit now, no account needed.
          </p>
          <Link to="/register" className="mt-8 inline-block rounded-full bg-[#fca311] px-8 py-3 text-lg font-bold text-[#14213d]">
            Create free account
          </Link>
        </div>
        <div className="rounded-3xl border-2 border-[#fca311] bg-[#0f1a30] p-6 text-center">
          <OhmsLaw />
        </div>
      </section>
    </div>
  );
}
