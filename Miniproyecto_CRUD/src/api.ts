import type { NuevaZapatilla, Zapatilla } from "./tipos.ts";

const URL = "http://localhost:3000/zapatillas";

async function pedir<T>(url: string, opciones?: RequestInit): Promise<T> {
  const respuesta = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...opciones,
  });
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
  return (await respuesta.json()) as T;
}

export const api = {
  listar: (signal?: AbortSignal) => pedir<Zapatilla[]>(URL, { signal }),
  crear: (datos: NuevaZapatilla) =>
    pedir<Zapatilla>(URL, { method: "POST", body: JSON.stringify(datos) }),
  editar: (id: number, datos: NuevaZapatilla) =>
    pedir<Zapatilla>(`${URL}/${id}`, { method: "PUT", body: JSON.stringify(datos) }),
  borrar: (id: number) => pedir<object>(`${URL}/${id}`, { method: "DELETE" }),
};