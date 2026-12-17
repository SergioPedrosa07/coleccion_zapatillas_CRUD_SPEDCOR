import { useEffect, useState } from "react";
import { api } from "./api.ts";
import { Buscador } from "./components/Buscador.tsx";
import { ZapatillaForm } from "./components/ZapatillaForm.tsx";
import { ZapatillaTable } from "./components/ZapatillaTable.tsx";
import type { NuevaZapatilla, Zapatilla } from "./tipos.ts";

export default function App() {
  const [zapatillas, setZapatillas] = useState<Zapatilla[]>([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [enEdicion, setEnEdicion] = useState<number | null>(null);
  const [version, setVersion] = useState(0);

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
    setGuardando(true);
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
    } finally {
      setGuardando(false);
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
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white shadow-xs">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Tienda de zapatillas
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Gestión de catálogo, tallas y control de inventario
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
          >
            {error}
          </div>
        )}

        <section aria-label="Búsqueda" className="rounded-lg border border-slate-200 bg-white p-5 shadow-xs">
          <Buscador texto={busqueda} onBuscar={setBusqueda} />
        </section>

        <section aria-label="Formulario de zapatilla" className="rounded-lg border border-slate-200 bg-white p-5 shadow-xs">
          <ZapatillaForm
            key={`${enEdicion ?? "nueva"}-${version}`}
            inicial={seleccionada}
            guardando={guardando}
            onGuardar={guardar}
            onCancelar={limpiarFormulario}
          />
        </section>

        <section aria-label="Listado de zapatillas" className="rounded-lg border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="mb-4 text-lg font-bold text-slate-900">
            Inventario ({filtradas.length})
          </h2>
          {cargando ? (
            <p role="status" className="py-6 text-center text-sm font-medium text-slate-700">
              Cargando…
            </p>
          ) : (
            <ZapatillaTable zapatillas={filtradas} onEditar={setEnEdicion} onBorrar={borrar} />
          )}
        </section>
      </main>
    </div>
  );
}