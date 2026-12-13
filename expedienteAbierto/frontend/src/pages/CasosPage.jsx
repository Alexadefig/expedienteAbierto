import { useEffect, useState } from "react";
import CasoForm from "../components/CasoForm.jsx";
import CasoList from "../components/CasoList.jsx";
import { createCaso, deleteCaso, getCasos, updateCaso } from "../services/api.js";

function CasosPage() {
  const [casos, setCasos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [recargar, setRecargar] = useState(0);
  const [casoEditando, setCasoEditando] = useState(null);
  const [aviso, setAviso] = useState("");

  // GET: pide los casos al cargar la página y cada vez que se pulsa "Reintentar"
  useEffect(() => {
    const cargarCasos = async () => {
      setCargando(true);
      setError(null);
      try {
        const datos = await getCasos();
        setCasos(datos);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };
    cargarCasos();
  }, [recargar]);

  // POST o PUT según si se está editando un caso
  const guardarCaso = async (datos) => {
    if (casoEditando) {
      const actualizado = await updateCaso(casoEditando._id, datos);
      setCasos((anteriores) => anteriores.map((c) => (c._id === actualizado._id ? actualizado : c)));
      setCasoEditando(null);
      setAviso(`Caso ${actualizado.codigo} actualizado`);
    } else {
      const nuevo = await createCaso(datos);
      // El nuevo caso aparece en el listado sin volver a pedirlo todo
      setCasos((anteriores) => [...anteriores, nuevo]);
      setAviso(`Caso ${nuevo.codigo} creado`);
    }
  };

  // DELETE: pide confirmación y quita el caso del listado
  const eliminarCaso = async (caso) => {
    if (!window.confirm(`¿Eliminar el caso ${caso.codigo}?`)) return;
    try {
      await deleteCaso(caso._id);
      setCasos((anteriores) => anteriores.filter((c) => c._id !== caso._id));
      if (casoEditando?._id === caso._id) setCasoEditando(null);
      setAviso(`Caso ${caso.codigo} eliminado`);
    } catch (err) {
      setAviso(`Error: ${err.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#008080] p-4 sm:p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="window">
          <div className="title-bar">
            <h1 className="title-bar-text">Expediente Abierto - Archivo de casos</h1>
          </div>
          <div className="window-body">
            <p className="text-sm">Departamento de Investigación. Gestiona los expedientes del juego.</p>
          </div>
          <div className="status-bar">
            <p className="status-bar-field">
              {cargando ? "Cargando..." : error ? "Sin conexión" : `${casos.length} casos`}
            </p>
            <p className="status-bar-field" role="status">
              {aviso || "Listo"}
            </p>
          </div>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-3">
          <section className="window">
            <div className="title-bar">
              <h2 className="title-bar-text">
                {casoEditando ? `Editar ${casoEditando.codigo}` : "Nuevo caso"}
              </h2>
            </div>
            <div className="window-body">
              {/* key hace que el formulario se reinicie al cambiar de caso */}
              <CasoForm
                key={casoEditando?._id ?? "nuevo"}
                caso={casoEditando}
                onGuardar={guardarCaso}
                onCancelar={() => setCasoEditando(null)}
              />
            </div>
          </section>

          <section className="window lg:col-span-2">
            <div className="title-bar">
              <h2 className="title-bar-text">Casos</h2>
            </div>
            <div className="window-body">
              <CasoList
                casos={casos}
                cargando={cargando}
                error={error}
                onReintentar={() => setRecargar((n) => n + 1)}
                onEditar={setCasoEditando}
                onEliminar={eliminarCaso}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default CasosPage;
