import { useState } from "react";
import { autoSeed } from "../lib/api";

export default function AutoSeed() {
  const [count, setCount] = useState(12);
  const [msg, setMsg] = useState("");

  async function run() {
    try {
      await autoSeed(count);
      setMsg("Datos demo creados");
    } catch (e: any) {
      setMsg(e.message ?? "Error al crear");
    }
  }

  return (
    <main className="max-w-xl mx-auto p-6 space-y-4">
      <h2 className="text-2xl font-bold">Auto-crear datos demo</h2>
      <div className="card p-4 space-y-3">
        <input type="number" min={1} className="input w-32" value={count} onChange={(e)=>setCount(Number(e.target.value))}/>
        <button onClick={run} className="btn-primary">Generar</button>
        {msg && <p className="text-sm text-slate-600">{msg}</p>}
      </div>
    </main>
  );
}
