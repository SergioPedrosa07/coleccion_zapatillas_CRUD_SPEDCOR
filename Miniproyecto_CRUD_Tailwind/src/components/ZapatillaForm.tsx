import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { EXTRAS, TIPOS } from "../tipos.ts";
import type { Extra, NuevaZapatilla, Tipo, Zapatilla } from "../tipos.ts";

interface Props {
  inicial?: Zapatilla;
  guardando: boolean;
  onGuardar: (datos: NuevaZapatilla) => void;
  onCancelar: () => void;
}

export function ZapatillaForm({ inicial, guardando, onGuardar, onCancelar }: Props) {
  const [valores, setValores] = useState({
    marca: inicial?.marca ?? "",
    modelo: inicial?.modelo ?? "",
    talla: String(inicial?.talla ?? ""),
    precio: String(inicial?.precio ?? ""),
    stock: String(inicial?.stock ?? ""),
    notas: inicial?.notas ?? "",
  });
  const [tipo, setTipo] = useState<Tipo>(inicial?.tipo ?? "running");
  const [extras, setExtras] = useState<Extra[]>(inicial?.extras ?? []);

  function cambiar(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setValores({ ...valores, [e.target.name]: e.target.value });
  }

  function alternarExtra(extra: Extra) {
    setExtras(extras.includes(extra) ? extras.filter((x) => x !== extra) : [...extras, extra]);
  }

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!valores.marca.trim() || !valores.modelo.trim()) {
      alert("La marca y el modelo son obligatorios");
      return;
    }
    onGuardar({
      marca: valores.marca.trim(),
      modelo: valores.modelo.trim(),
      talla: Number.parseFloat(valores.talla),
      precio: Number.parseFloat(valores.precio),
      stock: Number.parseInt(valores.stock, 10),
      notas: valores.notas,
      tipo,
      extras,
    });
  }

  const estiloInput =
    "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-slate-900 placeholder-slate-500 transition focus:border-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

  return (
    <form onSubmit={enviar} className="space-y-5">
      <h2 className="text-lg font-bold text-slate-900">
        {inicial ? "Editar zapatilla" : "Añadir nueva zapatilla"}
      </h2>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="campo-marca" className="mb-1 block text-sm font-medium text-slate-800">
            Marca
          </label>
          <input
            id="campo-marca"
            name="marca"
            placeholder="Ej. Nike"
            value={valores.marca}
            onChange={cambiar}
            required
            className={estiloInput}
          />
        </div>

        <div>
          <label htmlFor="campo-modelo" className="mb-1 block text-sm font-medium text-slate-800">
            Modelo
          </label>
          <input
            id="campo-modelo"
            name="modelo"
            placeholder="Ej. Pegasus 41"
            value={valores.modelo}
            onChange={cambiar}
            required
            className={estiloInput}
          />
        </div>

        <div>
          <label htmlFor="campo-talla" className="mb-1 block text-sm font-medium text-slate-800">
            Talla
          </label>
          <input
            id="campo-talla"
            name="talla"
            placeholder="Ej. 42"
            type="number"
            min="20"
            max="50"
            step="0.5"
            value={valores.talla}
            onChange={cambiar}
            required
            className={estiloInput}
          />
        </div>

        <div>
          <label htmlFor="campo-precio" className="mb-1 block text-sm font-medium text-slate-800">
            Precio (€)
          </label>
          <input
            id="campo-precio"
            name="precio"
            placeholder="Ej. 129.99"
            type="number"
            min="0"
            step="0.01"
            value={valores.precio}
            onChange={cambiar}
            required
            className={estiloInput}
          />
        </div>

        <div>
          <label htmlFor="campo-stock" className="mb-1 block text-sm font-medium text-slate-800">
            Stock disponible
          </label>
          <input
            id="campo-stock"
            name="stock"
            placeholder="Ej. 8"
            type="number"
            min="0"
            step="1"
            value={valores.stock}
            onChange={cambiar}
            required
            className={estiloInput}
          />
        </div>

        <fieldset className="rounded-lg border border-slate-200 p-3">
          <legend className="px-1 text-sm font-medium text-slate-800">Tipo</legend>
          <div className="flex flex-wrap gap-3 pt-1">
            {TIPOS.map((t) => (
              <label
                key={t}
                className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-800"
              >
                <input
                  type="radio"
                  name="tipo"
                  checked={tipo === t}
                  onChange={() => setTipo(t)}
                  className="h-4 w-4 accent-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                />
                <span className="capitalize">{t}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="rounded-lg border border-slate-200 p-3 lg:col-span-2">
          <legend className="px-1 text-sm font-medium text-slate-800">Extras</legend>
          <div className="flex flex-wrap gap-4 pt-1">
            {EXTRAS.map((x) => (
              <label
                key={x}
                className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-800"
              >
                <input
                  type="checkbox"
                  checked={extras.includes(x)}
                  onChange={() => alternarExtra(x)}
                  className="h-4 w-4 rounded accent-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                />
                <span className="capitalize">{x}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="lg:col-span-2">
          <label htmlFor="campo-notas" className="mb-1 block text-sm font-medium text-slate-800">
            Notas
          </label>
          <textarea
            id="campo-notas"
            name="notas"
            rows={2}
            placeholder="Observaciones adicionales..."
            value={valores.notas}
            onChange={cambiar}
            className={estiloInput}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={guardando}
          aria-busy={guardando}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {guardando ? "Guardando…" : inicial ? "Guardar cambios" : "Añadir"}
        </button>

        {inicial && (
          <button
            type="button"
            disabled={guardando}
            onClick={onCancelar}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-60"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}