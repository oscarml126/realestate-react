import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import FiltersPrime from "../components/Filters";
import { fetchProperties, type PropertyDto } from "../lib/api";
import { DataView } from "primereact/dataview";
import { Paginator } from "primereact/paginator";
import type { PaginatorPageChangeEvent } from "primereact/paginator";

function useQS() {
  const { search } = useLocation();
  return new URLSearchParams(search);
}

export default function Home() {
  const qs = useQS();
  const nav = useNavigate();

  const [items, setItems] = useState<PropertyDto[]>([]);
  const [total, setTotal] = useState(0);
  const page = Number(qs.get("page") ?? 1);
  const pageSize = Number(qs.get("pageSize") ?? 12);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = {
      name: qs.get("name") ?? undefined,
      address: qs.get("address") ?? undefined,
      priceMin: qs.get("priceMin") ? Number(qs.get("priceMin")) : undefined,
      priceMax: qs.get("priceMax") ? Number(qs.get("priceMax")) : undefined,
      page,
      pageSize
    };
    setLoading(true);
    fetchProperties(q)
      .then((res) => {
        setItems(res.items);
        setTotal(res.total);
      })
      .finally(() => setLoading(false));
  }, [qs.toString()]);

  const onPageChange = (e: PaginatorPageChangeEvent) => {
    const nextPage = Math.floor(e.first / e.rows) + 1;
    const q = new URLSearchParams(qs.toString());
    q.set("page", String(nextPage));
    q.set("pageSize", String(e.rows));
    nav("/?" + q.toString());
  };

  return (
    <main className="mx-auto p-3 md:p-4" style={{ maxWidth: 1200 }}>
      <div className="mb-3">
        <h1 className="text-900 font-bold" style={{ fontSize: "1.75rem" }}>
          Casas en Venta en Colombia
        </h1>
        <p className="text-600">
          {loading ? "Cargando…" : `Resultados: ${total.toLocaleString("es-CO")}`}
        </p>
      </div>

      <FiltersPrime />

      <div className="mt-4">
        <DataView
          value={items}
          loading={loading}
          layout="grid"
          itemTemplate={(p) =>
            p ? (
              <div className="col-12 sm:col-6 lg:col-3 p-2">
                {/* import dinámico para evitar ciclos */}
                {/**/}
                <LazyCard p={p} />
              </div>
            ) : null
          }
          rows={pageSize}
          paginator={false}
          className="grid"
        />
      </div>

      <div className="mt-3">
        <Paginator
          first={(page - 1) * pageSize}
          rows={pageSize}
          totalRecords={total}
          rowsPerPageOptions={[8, 12, 16, 24]}
          onPageChange={onPageChange}
          template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
        />
      </div>
    </main>
  );
}

/** pequeño truco para que TS no grite por import circular */
import PropertyCardPrime from "../components/PropertyRowCard";
function LazyCard({ p }: { p: PropertyDto }) {
  return <PropertyCardPrime p={p} />;
}
