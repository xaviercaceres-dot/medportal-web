# MedPortal — Sistema de Gestión de Turnos Médicos (Frontend)

### Integrantes del grupo: Caceres Xavier, Nicolas Quintero, Amado Maximiliano

Frontend del Sistema de Turnos Médicos (UTN FRT). Aplicación SPA hecha con **React + Vite**,
**React Router**, **React Hook Form**, **Axios** y **Tailwind CSS**, que consume la API REST
`Dsw2026Tpi.Api` (ASP.NET Core).
https://github.com/xaviercaceres-dot/medportal-api


🔗 **Repositorio del Backend (API REST):** [Ver código en ASP.NET Core](https://github.com/xaviercaceres-dot/medportal-api)

## Requisitos

- Node.js 20 o superior y npm.
- Backend `Dsw2026Tpi.Api` en ejecución con el perfil **http** (`http://localhost:5278`):

  ```bash
  dotnet run --project Dsw2026Tpi.Api --launch-profile http
  ```

## Configuración

El archivo `.env.development` define a dónde se envían las llamadas a la API:

| Variable                    | Valor por defecto       | Uso                                                            |
| --------------------------- | ----------------------- | -------------------------------------------------------------- |
| `VITE_BACKEND_URL`          | `/`                     | `baseURL` de Axios (las rutas empiezan con `/api/...`).        |
| `VITE_BACKEND_PROXY_TARGET` | `http://localhost:5278` | Destino del proxy de Vite para todo lo que empieza con `/api`. |

`.env.example` documenta las mismas variables (con comentarios) por si se necesita un
`.env.development.local` con otros valores.

Como el navegador llama al mismo origen de Vite y el proxy reenvía las solicitudes al backend,
no hace falta agregar el puerto de Vite (5173) a la lista de CORS del backend.

## Ejecución

```bash
npm install      # instala las dependencias
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run lint          # ESLint (incluye las reglas de Prettier)
npm run format:check  # npx prettier --check .
npm test              # pruebas unitarias con Vitest (reglas de negocio y helpers)
npm run build         # genera la carpeta dist para producción
```

## Acceso

| Rol           | Pantalla de acceso | Credenciales                                                                                 |
| ------------- | ------------------ | -------------------------------------------------------------------------------------------- |
| Paciente      | `/login`           | Email + DNI (7 u 8 dígitos). Si es el primer ingreso, el backend registra al paciente.       |
| Médico        | `/doctor/login`    | Email + matrícula profesional.                                                               |
| Administrador | `/admin/login`     | Email + contraseña del administrador inicial (`Admin:Email` / `Admin:Password` del backend). |

Desde las pantallas de acceso también se puede cambiar al portal correspondiente.

En `sessionStorage` solo se guarda el token JWT (y el email, para mostrarlo). El rol, el DNI del
paciente y el vencimiento se leen de los claims del token; si el token venció o tiene un rol
desconocido la sesión se descarta, y al llegar el vencimiento se cierra sola. Al cerrar sesión se
llama a `POST /api/auth/logout`, que revoca el token en el backend.

Las rutas privadas se protegen con `ProtectedRoute allowedRoles={[...]}`: sin sesión redirige al
login correspondiente y con otro rol redirige al inicio de ese rol.

## Funcionalidades

### Paciente

- Inicio de sesión con email y DNI.
- Reserva de turnos siguiendo el flujo especialidad → médico → día y horario → motivo.
- Navegación semanal entre turnos disponibles.
- Confirmación de la cita y visualización del resumen seleccionado.
- Consulta de las citas reservadas en `/appointments`.
- Cancelación de citas confirmadas mediante un diálogo de confirmación.

### Médico

- Inicio de sesión con email y matrícula profesional.
- Visualización de los turnos asignados en `/doctor/home`.
- Filtrado de la agenda por fecha y estado:
  confirmado, completado, cancelado o ausente.
- Paginación de la agenda de pacientes.
- Configuración de la disponibilidad horaria en `/doctor/availability`.
- Alta o actualización de los días y rangos de atención del mes en curso.
- Generación automática de turnos de 30 minutos desde hoy hasta fin de mes.

### Administrador

- Tablero general con métricas de médicos activos, especialidades activas y turnos confirmados
  para hoy.
- Alta, edición y baja lógica de médicos y especialidades.
- Directorio de profesionales con búsqueda y paginación.
- Configuración de disponibilidad horaria para los médicos.
- Consulta de citas del día.
- Búsqueda combinada de citas por especialidad, médico, DNI y fecha.
- Resultados paginados con datos del paciente, profesional, especialidad, fecha y estado.

Las rutas privadas verifican el rol almacenado en el JWT. Un usuario autenticado no puede
acceder al área correspondiente a otro rol.

## Rutas principales

| Portal        | Ruta                   | Contenido                         |
| ------------- | ---------------------- | --------------------------------- |
| Paciente      | `/`                    | Reserva de turnos                 |
| Paciente      | `/appointments`        | Turnos reservados y cancelación   |
| Médico        | `/doctor/home`         | Agenda de turnos                  |
| Médico        | `/doctor/availability` | Configuración de disponibilidad   |
| Administrador | `/admin/home`          | Tablero y métricas                |
| Administrador | `/admin/doctors`       | Gestión de médicos                |
| Administrador | `/admin/specialties`   | Gestión de especialidades         |
| Administrador | `/admin/availability`  | Disponibilidad horaria de médicos |
| Administrador | `/admin/appointments`  | Búsqueda y seguimiento de citas   |

## Estructura (Screaming Architecture)

```
src/
├── App.jsx                 # rutas (createBrowserRouter) y AuthProvider
├── main.jsx
├── index.css / elements.css
└── modules/
    ├── auth/               # logins, sesión y rutas privadas
    │   ├── components/     # ProtectedRoute, AuthLayout, LoginField, íconos
    │   ├── context/        # AuthProvider (Context API)
    │   ├── helpers/        # roles, lectura del JWT y reglas de validación
    │   ├── hook/           # useAuth
    │   ├── pages/          # AdminLoginPage, DoctorLoginPage, PatientLoginPage
    │   └── services/       # llamadas a /api/auth, incluyendo login por rol
    ├── dashboard/          # layout del administrador y tablero
    ├── doctors/            # médicos
    ├── specialties/        # especialidades
    ├── availability/       # disponibilidad horaria
    ├── appointments/       # agenda médica y búsqueda de citas
    ├── patients/           # portal del paciente: layout, reserva (PatientHome) y sus turnos
    └── shared/             # cliente Axios, errores, componentes base (Button, IconButton,
                            # Input, Card, Modal, ConfirmDialog, DataTableCard...), hooks
                            # genéricos (useCrudList, useDebouncedValue) y utilidades
```

Cada módulo separa páginas (`pages`), componentes de presentación (`components`), custom hooks
con la lógica y el estado (`hook`/`hooks`) y acceso a la API (`services`); las vistas no
construyen URLs ni usan Axios directamente. Los formularios se validan con React Hook Form.

El detalle de los endpoints consumidos está en [API_ENDPOINT_MAPPING.md](API_ENDPOINT_MAPPING.md).
