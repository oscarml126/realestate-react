import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CreateJson from "./pages/CreateJson";
import CreateForm from "./pages/CreateForm";
import AutoSeed from "./pages/AutoSeed";
import { Menubar } from "primereact/menubar";

export default function App() {
  const start = <Link to="/" className="text-900 font-bold text-lg no-underline">RealEstate</Link>;
  const model = [
    { label: "Inicio", icon: "pi pi-home", url: "/" },
    { label: "Nueva (JSON)", icon: "pi pi-plus", url: "/new" },
    { label: "Nueva (form)", icon: "pi pi-pencil", url: "/form" },
    { label: "Auto crear", icon: "pi pi-cog", url: "/auto" },
  ];

  return (
    <div className="min-h-screen surface-ground">
      <Menubar model={model} start={start} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new" element={<CreateJson />} />
        <Route path="/form" element={<CreateForm />} />
        <Route path="/auto" element={<AutoSeed />} />
      </Routes>
    </div>
  );
}
