import { useState } from "react";
import { createProperty, type PropertyDto } from "../lib/api";

export default function CreateJson() {
  const [payload] = useState<PropertyDto>({
    idOwner: "own-000",
    name: "Nuevo Inmueble",
    addressProperty: "Cl 123 #45-67, Bogotá",
    priceProperty: 850000000,
    image: "https://picsum.photos/seed/999/600/400",
  });
  const [msg, setMsg] = useState("");

  async function submit() {
    try {
      await createProperty(payload);
      setMsg("Creado con éxito");
    } catch (e: any) {
      setMsg(e.message ?? "Error al crear");
    }
  }

  return (
    <main className="max-w-3xl mx-auto p-6 space-y-4">
      <h2 className="text-2xl font-bold">Crear propiedad (JSON)</h2>
      <pre className="card p-4 text-sm overflow-auto">
        {JSON.stringify(payload, null, 2)}
      </pre>
      <button onClick={submit} className="btn-primary">Enviar</button>
      {msg && <p className="text-sm text-slate-600">{msg}</p>}
    </main>
  );
}
