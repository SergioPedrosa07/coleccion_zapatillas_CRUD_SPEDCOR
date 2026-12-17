import { useEffect, useState } from "react";
import { api } from "./api.ts";
import { Buscador } from "./components/Buscador.tsx";
import { ZapatillaForm } from "./components/ZapatillaForm.tsx";
import { ZapatillaTable } from "./components/ZapatillaTable.tsx";
import type { NuevaZapatilla, Zapatilla } from "./tipos.ts";

export default function App() {
  const [zapatillas, setZapatillas] = useState<Zapatilla[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [enEdicion, setEnEdicion] = useState<number | null>(null);
  const [version, setVersion] = useState(0); // al cambiar, vacía el formulario

  useEffect(() => {
    const control = new AbortController();
    api
      .listar(control.signal)
      .then((datos) => {
        setZapatillas(datos);
        setCargando(false);
      })
      .catch(() => {
        if (control.signal.aborted) return;
        setError("No se pudo cargar. ¿Está arrancado npm run api?");
        setCargando(false);
      });
    return () => control.abort();
  }, []);

  const seleccionada = zapatillas.find((z) => z.id === enEdicion);
  const texto = busqueda.toLowerCase();
  const filtradas = zapatillas.filter((z) => `${z.marca} ${z.modelo}`.toLowerCase().includes(texto));

  function limpiarFormulario() {
    setEnEdicion(null);
    setVersion((v) => v + 1);
  }

  async function guardar(datos: NuevaZapatilla) {
    try {
      if (enEdicion === null) {
        const nueva = await api.crear(datos);
        setZapatillas((lista) => [...lista, nueva]);
      } else {
        const cambiada = await api.editar(enEdicion, datos);
        setZapatillas((lista) => lista.map((z) => (z.id === cambiada.id ? cambiada : z)));
      }
      setError("");
      limpiarFormulario();
    } catch {
      setError("No se pudo guardar");
    }
  }

  async function borrar(id: number) {
    if (!confirm("¿Borrar esta zapatilla?")) return;
    try {
      await api.borrar(id);
      setZapatillas((lista) => lista.filter((z) => z.id !== id));
      if (id === enEdicion) limpiarFormulario();
      setError("");
    } catch {
      setError("No se pudo borrar");
    }
  }

  return (
    <main>
      <h1>Tienda de zapatillas</h1>
      <Buscador texto={busqueda} onBuscar={setBusqueda} />
      <ZapatillaForm
        key={`${enEdicion ?? "nueva"}-${version}`}
        inicial={seleccionada}
        onGuardar={guardar}
        onCancelar={limpiarFormulario}
      />
      {error && <p role="alert">{error}</p>}
      {cargando ? (
        <p role="status">Cargando…</p>
      ) : (
        <ZapatillaTable zapatillas={filtradas} onEditar={setEnEdicion} onBorrar={borrar} />
      )}
    </main>
  );
}