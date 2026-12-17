import type { Zapatilla } from "../tipos.ts";
import { ZapatillaRow } from "./ZapatillaRow.tsx";
import type { AccionesFila } from "./ZapatillaRow.tsx";

interface Props extends AccionesFila {
  zapatillas: Zapatilla[];
}

export function ZapatillaTable({ zapatillas, onEditar, onBorrar }: Props) {
  if (zapatillas.length === 0) {
    return (
      <p className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center text-sm font-medium text-slate-700">
        No hay zapatillas que coincidan con la búsqueda.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="min-w-full border-collapse text-left">
        <thead className="bg-slate-200 text-xs font-bold uppercase tracking-wider text-slate-800">
          <tr>
            <th scope="col" className="px-4 py-3">#</th>
            <th scope="col" className="px-4 py-3">Zapatilla</th>
            <th scope="col" className="px-4 py-3">Tipo</th>
            <th scope="col" className="px-4 py-3">Talla</th>
            <th scope="col" className="px-4 py-3 text-right">Precio</th>
            <th scope="col" className="px-4 py-3 text-right">Stock</th>
            <th scope="col" className="px-4 py-3">Extras</th>
            <th scope="col" className="px-4 py-3">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {zapatillas.map((z, i) => (
            <ZapatillaRow
              key={z.id}
              zapatilla={z}
              indice={i + 1}
              onEditar={onEditar}
              onBorrar={onBorrar}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}