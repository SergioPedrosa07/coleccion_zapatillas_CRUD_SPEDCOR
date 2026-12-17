import type { Tipo, Zapatilla } from "../tipos.ts";

export interface AccionesFila {
  onEditar: (id: number) => void;
  onBorrar: (id: number) => void;
}

interface Props extends AccionesFila {
  zapatilla: Zapatilla;
  indice: number;
}

const COLORES_TIPO: Record<Tipo, string> = {
  running: "bg-sky-100 text-sky-900 border-sky-300",
  baloncesto: "bg-orange-100 text-orange-900 border-orange-300",
  casual: "bg-emerald-100 text-emerald-900 border-emerald-300",
  montaña: "bg-purple-100 text-purple-900 border-purple-300",
};

export function ZapatillaRow({ zapatilla: z, indice, onEditar, onBorrar }: Props) {
  return (
    <tr className="border-b border-slate-200 odd:bg-white even:bg-blue-50 transition-colors hover:bg-blue-100/70">
      <td className="px-4 py-3 text-sm font-medium text-slate-700">{indice}</td>
      <td className="px-4 py-3 text-sm font-semibold text-slate-900">
        <div>
          {z.marca} {z.modelo}
        </div>
        {z.notas && <div className="text-xs font-normal text-slate-600">{z.notas}</div>}
      </td>
      <td className="px-4 py-3 text-sm">
        <span
          className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${COLORES_TIPO[z.tipo]}`}
        >
          {z.tipo}
        </span>
      </td>
      <td className="px-4 py-3 text-sm text-slate-800">{z.talla}</td>
      <td className="px-4 py-3 text-right text-sm font-medium whitespace-nowrap text-slate-900">
        {z.precio.toFixed(2)} €
      </td>
      <td className="px-4 py-3 text-right text-sm text-slate-900">
        <div className="font-semibold">{z.stock}</div>
        {z.stock <= 3 && (
          <span className="mt-0.5 inline-block rounded-lg bg-amber-100 px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-amber-900">
            Últimas unidades
          </span>
        )}
      </td>
      <td className="px-4 py-3 text-sm text-slate-700">
        {z.extras.length > 0 ? z.extras.join(", ") : "—"}
      </td>
      <td className="px-4 py-3 text-sm">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onEditar(z.id)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Editar
          </button>
          <button
            type="button"
            onClick={() => onBorrar(z.id)}
            className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            Borrar
          </button>
        </div>
      </td>
    </tr>
  );
}