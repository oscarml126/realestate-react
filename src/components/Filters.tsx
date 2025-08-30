import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";
import { Divider } from "primereact/divider";

export default function FiltersPrime() {
  const [params] = useSearchParams();
  const nav = useNavigate();

  const [name, setName] = useState(params.get("name") ?? "");
  const [address, setAddress] = useState(params.get("address") ?? "");
  const [priceMin, setPriceMin] = useState<number | null>(
    params.get("priceMin") ? Number(params.get("priceMin")) : null
  );
  const [priceMax, setPriceMax] = useState<number | null>(
    params.get("priceMax") ? Number(params.get("priceMax")) : null
  );

  useEffect(() => {
    setName(params.get("name") ?? "");
    setAddress(params.get("address") ?? "");
    setPriceMin(params.get("priceMin") ? Number(params.get("priceMin")) : null);
    setPriceMax(params.get("priceMax") ? Number(params.get("priceMax")) : null);
  }, [params]);

  function apply(e?: React.FormEvent) {
    e?.preventDefault();
    const q = new URLSearchParams();
    if (name) q.set("name", name);
    if (address) q.set("address", address);
    if (priceMin != null) q.set("priceMin", String(priceMin));
    if (priceMax != null) q.set("priceMax", String(priceMax));
    q.set("page", "1");
    q.set("pageSize", "12");
    nav("/?" + q.toString());
  }

  function clear() {
    setName("");
    setAddress("");
    setPriceMin(null);
    setPriceMax(null);
    nav("/");
  }

  return (
    <form onSubmit={apply} className="p-3 surface-card border-1 border-200 border-round shadow-1">
      <div className="grid align-items-center">
        <div className="col-12 md:col-3">
          <span className="p-input-icon-left w-full">
            <i className="pi pi-search" />
            <InputText
              className="w-full"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Buscar por nombre..."
            />
          </span>
        </div>

        <div className="col-12 md:col-3">
          <InputText
            className="w-full"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Dirección"
          />
        </div>

        <div className="col-6 md:col-2">
          <InputNumber
            className="w-full"
            inputClassName="w-full"
            value={priceMin ?? undefined}
            onValueChange={(e) => setPriceMin(e.value ?? null)}
            placeholder="Precio mín"
            mode="currency"
            currency="COP"
            locale="es-CO"
          />
        </div>

        <div className="col-6 md:col-2">
          <InputNumber
            className="w-full"
            inputClassName="w-full"
            value={priceMax ?? undefined}
            onValueChange={(e) => setPriceMax(e.value ?? null)}
            placeholder="Precio máx"
            mode="currency"
            currency="COP"
            locale="es-CO"
          />
        </div>

        <div className="col-12 md:col-2 flex gap-2 justify-content-end">
          <Button type="submit"  icon="pi pi-filter" />
          <Button type="button" severity="secondary"  icon="pi pi-times" onClick={clear} />
        </div>
      </div>
      <Divider className="hidden md:block" />
      <div className="flex gap-2 md:justify-content-end">
        <a className="p-button p-component p-button-outlined" href="/new">
          <span className="p-button-label">Agregar (JSON)</span>
        </a>
        <a className="p-button p-component p-button-success" href="/form">
          <span className="p-button-label">Agregar (Formulario)</span>
        </a>
      </div>
    </form>
  );
}
