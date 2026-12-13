// Todas las peticiones a la API están en este archivo.
// La URL base viene de la variable de entorno VITE_API_URL (archivo .env).
const API_URL = import.meta.env.VITE_API_URL;
const CASOS_URL = `${API_URL}/api/casos`;

// Hace la petición y devuelve el cuerpo de la respuesta.
// Si algo falla, lanza un error con un mensaje claro.
async function peticion(url, opciones = {}) {
  if (!API_URL) {
    throw new Error("Falta la variable VITE_API_URL en el archivo .env");
  }

  let respuesta;
  try {
    respuesta = await fetch(url, {
      ...opciones,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    throw new Error("No se pudo conectar con el servidor.");
  }

  const cuerpo = await respuesta.json().catch(() => null);

  // fetch no lanza error con respuestas 400, 404 o 500: lo comprobamos nosotros
  if (!respuesta.ok) {
    const mensaje = cuerpo?.mensaje ?? `Error del servidor (HTTP ${respuesta.status})`;
    // Los errores de validación de la API traen la lista de campos incorrectos
    const detalles = Array.isArray(cuerpo?.detalles) ? `: ${cuerpo.detalles.join(", ")}` : "";
    throw new Error(mensaje + detalles);
  }

  return cuerpo;
}

// GET /api/casos
export async function getCasos() {
  const cuerpo = await peticion(CASOS_URL);
  return cuerpo.data;
}

// POST /api/casos
export async function createCaso(caso) {
  const cuerpo = await peticion(CASOS_URL, {
    method: "POST",
    body: JSON.stringify(caso),
  });
  return cuerpo.data;
}

// PUT /api/casos/:id
export async function updateCaso(id, caso) {
  const cuerpo = await peticion(`${CASOS_URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(caso),
  });
  return cuerpo.data;
}

// DELETE /api/casos/:id
export async function deleteCaso(id) {
  await peticion(`${CASOS_URL}/${id}`, { method: "DELETE" });
}
