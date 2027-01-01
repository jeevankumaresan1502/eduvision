import { useState } from "react";

const steps = [
  ["Electric current", "Current is the flow of electric charge. It is measured in amperes (A). Watch the moving dots in the circuit."],
  ["Voltage", "Voltage is the push that drives the charge, measured in volts (V). Increase it: the current grows and the dots move faster."],
  ["Resistance", "Resistance opposes the current, measured in ohms (Ω). Increase it: the current becomes smaller."],
  ["Ohm's law", "At constant temperature, V = I × R. So I = V ÷ R. Try different values and check the answer."],
];

export default function OhmsLaw() {
  const [step, setStep] = useState(0);
  const [volts, setVolts] = useState(6);
  const [ohms, setOhms] = useState(3);
  const amps = volts / ohms;

  return (
    <div className="space-y-4">
      <style>{"@keyframes flow { to { stroke-dashoffset: -24; } }"}</style>
      <svg viewBox="0 0 320 180" className="w-full" role="img" aria-label="Circuit with a battery and a resistor">
        <path d="M40 40 H280 V140 H40 Z" fill="none" stroke="#475569" strokeWidth="4" />
        <path d="M40 40 H280 V140 H40 Z" fill="none" stroke="#facc15" strokeWidth="7" strokeLinecap="round"
          strokeDasharray="0 24" style={{ animation: `flow ${1 / amps}s linear infinite` }} />
        <rect x="20" y="70" width="40" height="40" fill="#4f46e5" />
        <text x="40" y="95" fill="white" textAnchor="middle" fontSize="13">{volts} V</text>
        <text x="40" y="64" fill="white" textAnchor="middle" fontSize="14">+</text>
        <text x="40" y="126" fill="white" textAnchor="middle" fontSize="14">−</text>
        <rect x="255" y="65" width="50" height="50" fill="#b45309" />
        <text x="280" y="95" fill="white" textAnchor="middle" fontSize="13">{ohms} Ω</text>
        <text x="160" y="95" fill="white" textAnchor="middle" fontSize="18">I = {amps.toFixed(2)} A</text>
      </svg>
      <p className="text-xs text-slate-400">Dots show conventional current (+ to −). Electrons move the opposite way.</p>

      <label className="block">Voltage: {volts} V
        <input type="range" min="1" max="12" value={volts} onChange={(e) => setVolts(+e.target.value)} className="w-full" />
      </label>
      <label className="block">Resistance: {ohms} Ω
        <input type="range" min="1" max="12" value={ohms} onChange={(e) => setOhms(+e.target.value)} className="w-full" />
      </label>

      <h2 className="text-xl font-bold">{step + 1}. {steps[step][0]}</h2>
      <p className="text-slate-300">{steps[step][1]}</p>
      <div className="flex justify-between">
        <button disabled={step === 0} onClick={() => setStep(step - 1)} className="disabled:opacity-30">← Previous</button>
        <button disabled={step === steps.length - 1} onClick={() => setStep(step + 1)} className="disabled:opacity-30">Next →</button>
      </div>
    </div>
  );
}
