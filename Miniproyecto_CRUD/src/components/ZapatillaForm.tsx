import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { EXTRAS, TIPOS } from "../tipos.ts";
import type { Extra, NuevaZapatilla, Tipo, Zapatilla } from "../tipos.ts";

interface Props {
  inicial?: Zapatilla;
  onGuardar: (datos: NuevaZapatilla) => void;
  onCancelar: () => void;
}

export function ZapatillaForm({ inicial, onGuardar, onCancelar }: Props) {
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

  function enviar(e: SubmitEvent<HTMLFormElement>) {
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

  return (
    <form onSubmit={enviar}>
      <input name="marca" aria-label="Marca" placeholder="Marca" value={valores.marca} onChange={cambiar} required />
      <input name="modelo" aria-label="Modelo" placeholder="Modelo" value={valores.modelo} onChange={cambiar} required />
      <input name="talla" aria-label="Talla" placeholder="Talla" type="number" min="20" max="50" step="0.5" value={valores.talla} onChange={cambiar} required />
      <input name="precio" aria-label="Precio" placeholder="Precio (€)" type="number" min="0" step="0.01" value={valores.precio} onChange={cambiar} required />
      <input name="stock" aria-label="Stock" placeholder="Stock" type="number" min="0" step="1" value={valores.stock} onChange={cambiar} required />

      <p>
        <strong>Tipo </strong>
        {TIPOS.map((t) => (
          <label key={t}>
            <input type="radio" name="tipo" checked={tipo === t} onChange={() => setTipo(t)} />
            {t}{" "}
          </label>
        ))}
      </p>
      <p>
        <strong>Extras </strong>
        {EXTRAS.map((x) => (
          <label key={x}>
            <input type="checkbox" checked={extras.includes(x)} onChange={() => alternarExtra(x)} />
            {x}{" "}
          </label>
        ))}
      </p>
      <p>
        <textarea name="notas" aria-label="Notas" placeholder="Notas" value={valores.notas} onChange={cambiar} />
      </p>
      <button type="submit">{inicial ? "Guardar cambios" : "Añadir"}</button>
      {inicial && (
        <button type="button" onClick={onCancelar}>Cancelar</button>
      )}
    </form>
  );
}