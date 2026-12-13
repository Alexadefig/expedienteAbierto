# Expediente Abierto

Juego de detectives full stack. Esta entrega (PEC 4) conecta el frontend en React con la API REST de la PEC 3 para gestionar los casos del juego, guardados en MongoDB Atlas.

| Parte | Tecnologías | Carpeta |
|---|---|---|
| Frontend (PEC 4) | React, Vite, Tailwind CSS, 98.css | `frontend/` |
| Backend (PEC 3) | Node.js, Express, Mongoose, MongoDB Atlas | `backend/` ([README de la API](backend/README.md)) |

## Enlaces

- Repositorio (frontend y backend): https://github.com/Alexadefig/expedienteAbierto
- Frontend desplegado: `PENDIENTE: URL de Vercel del frontend`
- API desplegada: `PENDIENTE: URL de Vercel del backend`

## Funcionalidades

- **Listado de casos (GET)**: se piden a la API al cargar la página, con mensaje de "Cargando casos…" y mensaje de error con botón para reintentar.
- **Crear caso (POST)**: formulario controlado. El caso nuevo aparece en el listado al momento.
- **Editar caso (PUT)** y **eliminar caso (DELETE)** desde cada tarjeta.

## Estructura del frontend

```
frontend/
├── src/
│   ├── services/
│   │   └── api.js           # todas las peticiones a la API (fetch)
│   ├── components/
│   │   ├── CasoList.jsx     # listado y estados de carga y error
│   │   ├── CasoCard.jsx     # tarjeta reutilizable de un caso
│   │   └── CasoForm.jsx     # formulario de creación y edición
│   ├── pages/
│   │   └── CasosPage.jsx    # useState, useEffect y lógica de la página
│   ├── App.jsx
│   └── main.jsx
├── .env                     # VITE_API_URL (no se sube)
└── .env.example
```

## Instalación y ejecución en local

Requisitos: Node.js 18 o superior y la base de datos de MongoDB Atlas de la PEC 2.

```bash
git clone https://github.com/Alexadefig/expedienteAbierto.git
cd expedienteAbierto
```

**1. Backend** (en una terminal):

```bash
cd backend
npm install
cp .env.example .env    # y rellena MONGODB_URI
npm run dev             # http://localhost:3000
```

**2. Frontend** (en otra terminal):

```bash
cd frontend
npm install
cp .env.example .env
npm run dev             # http://localhost:5173
```

## Variables de entorno

**backend/.env**

| Variable | Descripción | Ejemplo |
|---|---|---|
| `MONGODB_URI` | Cadena de conexión de MongoDB Atlas | `mongodb+srv://usuario:pass@cluster0.xxxxx.mongodb.net/` |
| `DB_NAME` | Nombre de la base de datos | `expediente_abierto` |
| `PORT` | Puerto local de la API | `3000` |

**frontend/.env**

| Variable | Descripción | Ejemplo |
|---|---|---|
| `VITE_API_URL` | URL base de la API, sin `/api` ni barra al final | `http://localhost:3000` o la URL de Vercel del backend |

Los archivos `.env` no se suben a GitHub. Cada carpeta tiene su `.env.example`.

## Endpoints usados por el frontend

| Método | Endpoint | Uso en la interfaz |
|---|---|---|
| GET | `/api/casos` | Listado de casos al cargar la página |
| POST | `/api/casos` | Formulario "Nuevo caso" |
| PUT | `/api/casos/:id` | Botón "Editar" y "Guardar cambios" |
| DELETE | `/api/casos/:id` | Botón "Eliminar" |

El resto de endpoints de la API (usuarios, sospechosos y objetivos) están documentados en el [README del backend](backend/README.md).

## Flujo de la aplicación

```mermaid
flowchart TD
    A[El usuario abre la web] --> B[CasosPage]
    B --> C["useEffect pide los casos"]
    C --> D["api.js: getCasos()"]
    D -->|GET /api/casos| E[(API Express + MongoDB Atlas)]
    E --> F{Respuesta}
    F -->|esperando| G["Cargando casos…"]
    F -->|error| H[Mensaje de error + Reintentar]
    H --> C
    F -->|ok| I["useState guarda los casos"]
    I --> J[CasoList con una CasoCard por caso]

    K[CasoForm controlado] -->|"api.js: createCaso()"| L["POST /api/casos"]
    L --> E
    E -->|caso creado| I

    J -->|Editar| K
    K -->|"api.js: updateCaso()"| M["PUT /api/casos/:id"]
    M --> E
    J -->|Eliminar| N["api.js: deleteCaso()"]
    N -->|"DELETE /api/casos/:id"| E
```

## Despliegue en Vercel

Se crean dos proyectos en Vercel a partir del mismo repositorio:

1. **Backend**: Root Directory `backend`. Variables `MONGODB_URI` y `DB_NAME`. En MongoDB Atlas, Network Access debe permitir `0.0.0.0/0`.
2. **Frontend**: Root Directory `frontend` (Vercel detecta Vite). Variable `VITE_API_URL` con la URL del backend desplegado, sin barra final.

Si se cambia `VITE_API_URL` en Vercel, hay que volver a desplegar el frontend, porque Vite incluye la variable al compilar.
