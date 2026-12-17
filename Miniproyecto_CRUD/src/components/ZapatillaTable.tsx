import type { Zapatilla } from "../tipos.ts";
import { ZapatillaRow } from "./ZapatillaRow.tsx";
import type { AccionesFila } from "./ZapatillaRow.tsx";

interface Props extends AccionesFila {
  zapatillas: Zapatilla[];
}

export function ZapatillaTable({ zapatillas, onEditar, onBorrar }: Props) {
  if (zapatillas.length === 0) return <p>No hay zapatillas.</p>;

  return (
    <table>
      <thead>
        <tr>
          {["#", "Zapatilla", "Tipo", "Talla", "Precio", "Stock", "Extras", "Acciones"].map((c) => (
            <th key={c} scope="col">{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {zapatillas.map((z, i) => (
          <ZapatillaRow key={z.id} zapatilla={z} indice={i + 1} onEditar={onEditar} onBorrar={onBorrar} />
        ))}
      </tbody>
    </table>
  );
}