export type PropertyDto = {
    idOwner: string;
    name: string;
    addressProperty: string;
    priceProperty: number;
    image: string;
  };
  
  type Query = {
    name?: string;
    address?: string;
    priceMin?: number;
    priceMax?: number;
    page?: number;
    pageSize?: number;
  };
  
  const BASE = import.meta.env.VITE_API_BASE || "http://localhost:5108";
  
  /** AHORA apunta a /api/properties (tu controller) */
  export async function fetchProperties(q: Query) {
    const url = new URL(`${BASE}/api/properties`);
    Object.entries(q).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
    });
    const res = await fetch(url.toString());
    if (!res.ok) throw new Error("Error al cargar propiedades");
    return res.json() as Promise<{
      items: PropertyDto[];
      total: number;
      page: number;
      pageSize: number;
    }>;
  }
  
  export async function createProperty(body: PropertyDto) {
    const res = await fetch(`${BASE}/api/properties`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error("No se pudo crear");
    return res.json();
  }
  
  /** coincide con tu POST /api/properties/auto?count=N */
  export async function autoSeed(count = 12) {
    const res = await fetch(`${BASE}/api/properties/auto?count=${count}`, { method: "POST" });
    if (!res.ok) throw new Error("No se pudo auto-crear");
    return res.json();
  }
  