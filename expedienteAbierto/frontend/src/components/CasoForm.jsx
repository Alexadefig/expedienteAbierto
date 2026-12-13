import { useState } from "react";

const FORMULARIO_VACIO = {
  codigo: "",
  titulo: "",
  descripcion: "",
  victima: "",
  ubicacion: "",
  fechaDelCrimen: "",
  dificultad: "media",
  estado: "disponible",
  imagenPortada: "",
};

// El input datetime-local necesita la fecha como "2026-11-12T23:30" en hora local
function fechaParaInput(fechaIso) {
  if (!fechaIso) return "";
  const fecha = new Date(fechaIso);
  return new Date(fecha.getTime() - fecha.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

// Si se edita un caso, el formulario empieza con sus datos
function valoresIniciales(caso) {
  if (!caso) return FORMULARIO_VACIO;
  return {
    ...FORMULARIO_VACIO,
    ...caso,
    victima: caso.victima ?? "",
    ubicacion: caso.ubicacion ?? "",
    imagenPortada: caso.imagenPortada ?? "",
    fechaDelCrimen: fechaParaInput(caso.fechaDelCrimen),
  };
}

// Prepara los datos para la API. Los campos opcionales vacíos no se envían
function prepararDatos(valores) {
  return {
    codigo: valores.codigo.trim().toUpperCase(),
    titulo: valores.titulo.trim(),
    descripcion: valores.descripcion.trim(),
    victima: valores.victima.trim() || undefined,
    ubicacion: valores.ubicacion.trim() || undefined,
    fechaDelCrimen: valores.fechaDelCrimen ? new Date(valores.fechaDelCrimen).toISOString() : undefined,
    dificultad: valores.dificultad,
    estado: valores.estado,
    imagenPortada: valores.imagenPortada.trim() || undefined,
  };
}

// Las mismas reglas que el modelo de la API, para avisar antes de enviar
function validar(valores) {
  const errores = [];
  if (!/^EXP-\d{4}$/i.test(valores.codigo.trim())) errores.push("El código debe tener el formato EXP-0000");
  if (!valores.titulo.trim()) errores.push("El título es obligatorio");
  if (!valores.descripcion.trim()) errores.push("La descripción es obligatoria");
  return errores;
}

// Formulario controlado para crear un caso o editar uno existente
function CasoForm({ caso, onGuardar, onCancelar }) {
  const [valores, setValores] = useState(() => valoresIniciales(caso));
  const [errores, setErrores] = useState([]);
  const [enviando, setEnviando] = useState(false);
  const editando = Boolean(caso);

  // Un solo manejador para todos los campos, usando su atributo name
  const handleChange = (event) => {
    const { name, value } = event.target;
    setValores((anteriores) => ({ ...anteriores, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const erroresLocales = validar(valores);
    setErrores(erroresLocales);
    if (erroresLocales.length > 0) return;

    setEnviando(true);
    try {
      await onGuardar(prepararDatos(valores));
      // Tras crear, se vacía el formulario para poder añadir otro caso
      if (!editando) setValores(FORMULARIO_VACIO);
    } catch (err) {
      // Errores de la API, por ejemplo un código repetido
      setErrores([err.message]);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
      {errores.length > 0 && (
        <ul role="alert" className="list-inside list-disc border border-red-700 bg-red-50 p-2 text-red-800">
          {errores.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}

      <div className="field-row-stacked">
        <label htmlFor="codigo">Código *</label>
        <input id="codigo" name="codigo" type="text" placeholder="EXP-0100" value={valores.codigo} onChange={handleChange} />
      </div>
      <div className="field-row-stacked">
        <label htmlFor="titulo">Título *</label>
        <input id="titulo" name="titulo" type="text" value={valores.titulo} onChange={handleChange} />
      </div>
      <div className="field-row-stacked">
        <label htmlFor="descripcion">Descripción *</label>
        <textarea id="descripcion" name="descripcion" rows={3} value={valores.descripcion} onChange={handleChange} />
      </div>
      <div className="field-row-stacked">
        <label htmlFor="victima">Víctima</label>
        <input id="victima" name="victima" type="text" value={valores.victima} onChange={handleChange} />
      </div>
      <div className="field-row-stacked">
        <label htmlFor="ubicacion">Lugar</label>
        <input id="ubicacion" name="ubicacion" type="text" value={valores.ubicacion} onChange={handleChange} />
      </div>
      <div className="field-row-stacked">
        <label htmlFor="fechaDelCrimen">Fecha del crimen</label>
        <input id="fechaDelCrimen" name="fechaDelCrimen" type="datetime-local" value={valores.fechaDelCrimen} onChange={handleChange} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="field-row-stacked">
          <label htmlFor="dificultad">Dificultad</label>
          <select id="dificultad" name="dificultad" value={valores.dificultad} onChange={handleChange}>
            <option value="baja">Baja</option>
            <option value="media">Media</option>
            <option value="alta">Alta</option>
          </select>
        </div>
        <div className="field-row-stacked">
          <label htmlFor="estado">Estado</label>
          <select id="estado" name="estado" value={valores.estado} onChange={handleChange}>
            <option value="disponible">Disponible</option>
            <option value="borrador">Borrador</option>
            <option value="archivado">Archivado</option>
          </select>
        </div>
      </div>

      <div className="field-row-stacked">
        <label htmlFor="imagenPortada">URL de la imagen</label>
        <input id="imagenPortada" name="imagenPortada" type="text" placeholder="https://..." value={valores.imagenPortada} onChange={handleChange} />
      </div>

      <p>* Campos obligatorios</p>

      <div className="flex justify-end gap-2">
        {editando && (
          <button type="button" onClick={onCancelar} disabled={enviando}>
            Cancelar
          </button>
        )}
        <button type="submit" disabled={enviando}>
          {enviando ? "Guardando..." : editando ? "Guardar cambios" : "Crear caso"}
        </button>
      </div>
    </form>
  );
}

export default CasoForm;
