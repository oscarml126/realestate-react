import { useState } from "react";
import { createProperty } from "../lib/api";
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { useRef } from "react";

export default function CreateForm() {
  const toast = useRef<Toast>(null);
  const [price, setPrice] = useState<number | null>(835000000);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = {
      idOwner: String(fd.get("idOwner") ?? ""),
      name: String(fd.get("name") ?? ""),
      addressProperty: String(fd.get("addressProperty") ?? ""),
      priceProperty: Number(price ?? 0),
      image: String(fd.get("image") ?? ""),
    };
    try {
      await createProperty(body);
      toast.current?.show({ severity: "success", summary: "OK", detail: "Creado con éxito", life: 2000 });
      e.currentTarget.reset();
    } catch (err: any) {
      toast.current?.show({ severity: "error", summary: "Error", detail: err?.message ?? "No se pudo crear" });
    }
  }

  const header = (
    <div className="bg-primary p-3 text-0 font-bold border-round-top">
      Nueva Propiedad
    </div>
  );

  return (
    <main className="mx-auto p-3 md:p-4" style={{ maxWidth: 900 }}>
      <Toast ref={toast} />
      <Card header={header} className="border-1 border-200 shadow-1">
        <form onSubmit={onSubmit} className="p-fluid formgrid grid">
          <div className="field col-12 md:col-6">
            <label htmlFor="idOwner">Owner *</label>
            <InputText id="idOwner" name="idOwner" defaultValue="own-001" required />
          </div>

          <div className="field col-12 md:col-6">
            <label htmlFor="name">Nombre *</label>
            <InputText id="name" name="name" defaultValue="Apto Centro" required />
          </div>

          <div className="field col-12">
            <label htmlFor="addressProperty">Dirección *</label>
            <InputText id="addressProperty" name="addressProperty" defaultValue="Cl 145 #83-10, Bogotá" required />
          </div>

          <div className="field col-12 md:col-6">
            <label htmlFor="priceProperty">Precio *</label>
            <InputNumber
              inputId="priceProperty"
              value={price ?? undefined}
              onValueChange={(e) => setPrice(e.value ?? null)}
              mode="currency"
              currency="COP"
              locale="es-CO"
              className="w-full"
              inputClassName="w-full"
              required
            />
          </div>

          <div className="field col-12 md:col-6">
            <label htmlFor="image">Imagen (URL)</label>
            <InputText id="image" name="image" defaultValue="https://picsum.photos/seed/8234/600/400" />
          </div>

          <div className="col-12 flex gap-2 justify-content-end">
            <Button type="submit" label="Guardar" icon="pi pi-check" />
            <a href="/" className="p-button p-component p-button-outlined">
              <span className="p-button-label">Volver</span>
            </a>
          </div>
        </form>
      </Card>
    </main>
  );
}
