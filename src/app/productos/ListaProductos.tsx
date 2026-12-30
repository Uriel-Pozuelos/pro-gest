"use client";

import { useState } from "react";
import { formatearPesos, precioCentavosMayoreo, type Oferta } from "@/lib/precios";

interface ProductoVista {
  id: number;
  nombre: string;
  descripcion: string | null;
  precioMenudeoCentavos: number;
  variantes: { id: number; talla: number; existencias: { cantidad: number }[] }[];
}

interface Props {
  productos: ProductoVista[];
  ofertas: Oferta[];
}

type TipoPanel = "tallas" | "precios";
type PanelAbierto = { productoId: number; tipo: TipoPanel } | null;

const classBoton = (activo: boolean) =>
  [
    "rounded-3xl border px-2 py-1.5 text-sm shadow-md transition",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
    activo
      ? "border-sky-500 bg-sky-500 text-zinc-950"
      : "border-zinc-600 bg-zinc-800 text-zinc-100 hover:border-zinc-500 hover:bg-zinc-700",
  ].join(" ");

function PanelFlotante({
  titulo,
  onClose,
  children,
}: {
  titulo: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <article
      role="dialog"
      aria-label={titulo}
      className="fixed bottom-4 right-4 z-50 max-h-80 w-80 overflow-y-auto rounded-lg border bg-white p-4 text-zinc-900 shadow-xl"
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">{titulo}</h3>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-zinc-200 p-1 text-zinc-700 hover:bg-zinc-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <span className="sr-only">Cerrar</span>✕
        </button>
      </div>
      {children}
    </article>
  );
}

function TablaTallas({ variantes }: { variantes: ProductoVista["variantes"] }) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left font-semibold">
          <th>Talla</th>
          <th>Existencias</th>
        </tr>
      </thead>
      <tbody>
        {variantes.map((v) => (
          <tr key={v.id}>
            <td>{v.talla}</td>
            <td>{v.existencias.reduce((acc, e) => acc + e.cantidad, 0)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function TablaPrecios({
  precioMenudeoCentavos,
  ofertas,
}: {
  precioMenudeoCentavos: number;
  ofertas: Oferta[];
}) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left font-semibold">
          <th>Pares</th>
          <th>Descuento</th>
          <th>Precio</th>
        </tr>
      </thead>
      <tbody>
        {ofertas.map((o) => (
          <tr key={o.paresMinimos}>
            <td>{o.paresMinimos}</td>
            <td>{o.descuentoPorcentaje}%</td>
            <td>{formatearPesos(precioCentavosMayoreo(precioMenudeoCentavos, o))}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ListaProductos({ productos, ofertas }: Props) {
  const [panel, setPanel] = useState<PanelAbierto>(null);

  const alternar = (productoId: number, tipo: TipoPanel) => {
    setPanel((prev) =>
      prev?.productoId === productoId && prev.tipo === tipo
        ? null
        : { productoId, tipo }
    );
  };

  const productoActivo = panel
    ? productos.find((p) => p.id === panel.productoId)
    : undefined;

  return (
    <>
      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-zinc-100 shadow-lg shadow-black/20">
        <table className="w-full text-left text-sm">
          <thead className="font-semibold text-zinc-400">
            <tr>
              <th className="px-3 py-2">Estilo</th>
              <th className="px-3 py-2">Descripción</th>
              <th className="px-3 py-2">Precio menudeo</th>
              <th className="px-3 py-2">Tallas</th>
              <th className="px-3 py-2">Mayoreo</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id} className="border-t border-zinc-700">
                <td className="px-3 py-2">{p.nombre}</td>
                <td className="px-3 py-2">{p.descripcion ?? "Sin descripción"}</td>
                <td className="px-3 py-2">{formatearPesos(p.precioMenudeoCentavos)}</td>
                <td className="px-3 py-2">
                  <button
                    type="button"
                    className={classBoton(panel?.productoId === p.id && panel.tipo === "tallas")}
                    onClick={() => alternar(p.id, "tallas")}
                  >
                    Ver tallas
                  </button>
                </td>
                <td className="px-3 py-2">
                  <button
                    type="button"
                    className={classBoton(panel?.productoId === p.id && panel.tipo === "precios")}
                    onClick={() => alternar(p.id, "precios")}
                  >
                    Ver precios
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {panel && productoActivo && (
        <PanelFlotante
          titulo={`${panel.tipo === "tallas" ? "Tallas" : "Mayoreo"}: ${productoActivo.nombre}`}
          onClose={() => setPanel(null)}
        >
          {panel.tipo === "tallas" ? (
            <TablaTallas variantes={productoActivo.variantes} />
          ) : (
            <TablaPrecios
              precioMenudeoCentavos={productoActivo.precioMenudeoCentavos}
              ofertas={ofertas}
            />
          )}
        </PanelFlotante>
      )}
    </>
  );
}