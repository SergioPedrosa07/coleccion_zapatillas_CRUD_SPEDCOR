import type { Zapatilla } from "../tipos.ts";

export interface AccionesFila {
  onEditar: (id: number) => void;
  onBorrar: (id: number) => void;
}

interface Props extends AccionesFila {
  zapatilla: Zapatilla;
  indice: number;
}

export function ZapatillaRow({ zapatilla: z, indice, onEditar, onBorrar }: Props) {
  return (
    <tr>
      <td>{indice}</td>
      <td>{z.marca} {z.modelo}</td>
      <td>{z.tipo}</td>
      <td>{z.talla}</td>
      <td>{z.precio.toFixed(2)} €</td>
      <td>{z.stock}</td>
      <td>{z.extras.join(", ")}</td>
      <td>
        <button onClick={() => onEditar(z.id)}>Editar</button>
        <button onClick={() => onBorrar(z.id)}>Borrar</button>
      </td>
    </tr>
  );
}