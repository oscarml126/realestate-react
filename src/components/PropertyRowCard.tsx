import type { PropertyDto } from "../lib/api";
import { Button } from "primereact/button";
import { Tag } from "primereact/tag";

export default function PropertyCardPrime({ p }: { p: PropertyDto }) {
  return (
    <div className="surface-card border-1 border-200 border-round overflow-hidden shadow-1 h-full flex flex-column">
      {/* Imagen */}
      <div className="relative">
        <img
          src={p.image}
          alt={p.name}
          className="w-full"
          style={{ height: "200px", objectFit: "cover" }}
          loading="lazy"
        />
        <div className="absolute top-2 left-2">
          <Tag value="DESTACADO" severity="warning" />
        </div>
      </div>

      {/* Contenido */}
      <div className="p-3 flex-1 flex flex-column gap-2">
        <div className="text-900 font-bold" style={{ fontSize: "1.15rem" }}>{p.name}</div>
        <div className="text-600 white-space-nowrap overflow-hidden text-overflow-ellipsis">
          <i className="pi pi-map-marker text-600 mr-2" />
          {p.addressProperty}
        </div>
        <div className="text-800 font-bold mt-1">
          {p.priceProperty.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 })}
        </div>

        {/* Specs fake (puedes mapear reales si los tienes) */}
        <div className="flex gap-3 text-700">
          <span><i className="pi pi-home mr-1" />98 m²</span>
          <span><i className="pi pi-moon mr-1" />3 hab</span>
          <span><i className="pi pi-shield mr-1" />3 baños</span>
        </div>

        <div className="pt-2 mt-auto flex gap-2">
          <Button label="Contactar" icon="pi pi-envelope" />
          <Button label="Llamar" icon="pi pi-phone" severity="secondary" outlined />
        </div>

        <div className="text-500 text-sm">Owner: {p.idOwner}</div>
      </div>
    </div>
  );
}
