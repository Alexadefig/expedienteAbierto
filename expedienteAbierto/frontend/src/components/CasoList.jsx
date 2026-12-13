import CasoCard from "./CasoCard.jsx";

// Muestra el listado de casos y los estados de carga, error y lista vacía
function CasoList({ casos, cargando, error, onReintentar, onEditar, onEliminar }) {
  if (cargando) {
    return (
      <p role="status" className="p-4 text-center text-sm">
        Cargando casos…
      </p>
    );
  }

  if (error) {
    return (
      <div role="alert" className="flex flex-col items-center gap-3 p-4 text-center">
        <p className="text-sm font-bold">No se pudieron cargar los casos.</p>
        <p>{error}</p>
        <button type="button" onClick={onReintentar}>
          Reintentar
        </button>
      </div>
    );
  }

  if (casos.length === 0) {
    return <p className="p-4 text-center">No hay casos registrados todavía.</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {casos.map((caso) => (
        <CasoCard key={caso._id} caso={caso} onEditar={onEditar} onEliminar={onEliminar} />
      ))}
    </div>
  );
}

export default CasoList;
