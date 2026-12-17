export const TIPOS = ["running", "baloncesto", "casual", "montaña"] as const;
export const EXTRAS = ["impermeables", "edición limitada", "con caja"] as const;

export type Tipo = (typeof TIPOS)[number];
export type Extra = (typeof EXTRAS)[number];

export interface Zapatilla {
  id: number;
  marca: string;
  modelo: string;
  talla: number;
  precio: number;
  stock: number;
  tipo: Tipo;
  extras: Extra[];
  notas: string;
}

export type NuevaZapatilla = Omit<Zapatilla, "id">;