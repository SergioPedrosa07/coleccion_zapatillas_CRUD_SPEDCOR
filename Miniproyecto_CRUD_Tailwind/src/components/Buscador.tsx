interface Props {
  texto: string;
  onBuscar: (texto: string) => void;
}

export function Buscador({ texto, onBuscar }: Props) {
  return (
    <div>
      <label
        htmlFor="buscador-zapatillas"
        className="mb-1.5 block text-sm font-semibold text-slate-800"
      >
        Buscar zapatillas
      </label>
      <input
        id="buscador-zapatillas"
        type="search"
        placeholder="Buscar por marca o modelo..."
        value={texto}
        onChange={(e) => onBuscar(e.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-slate-900 placeholder-slate-500 transition focus:border-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      />
    </div>
  );
}