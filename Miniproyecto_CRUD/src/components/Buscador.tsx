interface Props {
  texto: string;
  onBuscar: (texto: string) => void;
}

export function Buscador({ texto, onBuscar }: Props) {
  return (
    <p>
      <input
        type="search"
        aria-label="Buscar"
        placeholder="Buscar por marca o modelo"
        value={texto}
        onChange={(e) => onBuscar(e.target.value)}
      />
    </p>
  );
}