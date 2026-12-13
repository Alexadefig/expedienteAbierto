import { useState } from "react";

const formatoFecha = new Intl.DateTimeFormat("es-ES", { dateStyle: "long", timeStyle: "short" });

// Tarjeta reutilizable que muestra los datos de un caso
function CasoCard({ caso, onEditar, onEliminar }) {
  // Si la imagen no carga, se muestra un recuadro "Sin imagen"
  const [imagenRota, setImagenRota] = useState(false);

  const fecha = caso.fechaDelCrimen ? formatoFecha.format(new Date(caso.fechaDelCrimen)) : "Sin fecha";

  return (
    <article className="window flex flex-col">
      <div className="title-bar">
        <h3 className="title-bar-text">{caso.codigo}.exe</h3>
      </div>

      <div className="window-body flex flex-1 flex-col gap-2">
        <div className="sunken-panel flex h-28 items-center justify-center bg-gray-200">
          {caso.imagenPortada && !imagenRota ? (
            <img
              src={caso.imagenPortada}
              alt={`Portada de ${caso.titulo}`}
              className="h-full w-full object-cover"
              onError={() => setImagenRota(true)}
            />
          ) : (
            <span className="text-gray-600">Sin imagen</span>
          )}
        </div>

        <h4 className="text-sm font-bold">{caso.titulo}</h4>
        <p>{caso.descripcion}</p>

        <dl className="grid grid-cols-[auto_1fr] gap-x-2">
          <dt className="font-bold">Víctima:</dt>
          <dd>{caso.victima || "Desconocida"}</dd>
          <dt className="font-bold">Lugar:</dt>
          <dd>{caso.ubicacion || "Desconocido"}</dd>
          <dt className="font-bold">Fecha:</dt>
          <dd>{fecha}</dd>
        </dl>

        <div className="mt-auto flex justify-end gap-2 pt-2">
          <button type="button" onClick={() => onEditar(caso)}>
            Editar
          </button>
          <button type="button" onClick={() => onEliminar(caso)}>
            Eliminar
          </button>
        </div>
      </div>

      <div className="status-bar">
        <p className="status-bar-field">Dificultad: {caso.dificultad}</p>
        <p className="status-bar-field">Estado: {caso.estado}</p>
      </div>
    </article>
  );
}

export default CasoCard;
