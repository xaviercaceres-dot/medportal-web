# AGENTS.md — Frontend (Sistema de Turnos React + Vite)

# AGENTS.md — Frontend (Sistema de Turnos React + Vite)

## 1. Flujo de trabajo obligatorio (Modo Mentor + Control)

- **Plan primero, código después:** Antes de crear o modificar archivos, presentá un plan breve con:
  1. Qué archivos vas a crear o editar.
  2. Qué endpoints consume y qué estados de pantalla maneja.
  3. Qué principios SOLID o patrón de diseño de React aplicás (y por qué).
  4. Qué comandos (`pnpm`, `git`) pensás ejecutar.
     Esperá mi aprobación explícita antes de aplicar cambios.
- **Explicación orientada a defensa:** Al finalizar, incluí un resumen corto (máximo 5 líneas) explicando _por qué_ se estructuró así y 2 preguntas rápidas para defender el flujo de datos.
- **Control de versiones:** Trabajamos en rama sincronizada con `development`. Recordame revisar `git diff` antes de hacer commit y nunca usar `git push --force`.
- **Cambios mínimos:** No agregues librerías nuevas ni modifiques estilos/componentes fuera del alcance pedido sin justificarlo y pedir permiso.

## 2. Arquitectura Modular y Convenciones

- **Módulos:** Respetar la organización en `appointments`, `auth`, `dashboard`, `doctors`, `patients`, `shared` y `specialties`.
- **Separación de capas:**
  - `*Api.js`: exclusivamente llamadas HTTP (ej: `appointmentsApi.js`).
  - `use*.js`: lógica y estado en custom hooks (ej: `useAppointmentsSearch.js`).
  - `*.jsx`: componentes visuales y páginas (ej: `AppointmentSearchFilters.jsx`, `AppointmentsTable.jsx`, `AppointmentsSearchPage.jsx`).
- **Estados explícitos:** Todo flujo asíncrono debe manejar **cargando**, **éxito** y **error del backend**.
- **Regla de UX:** En la reserva de turnos del paciente, **no auto-seleccionar un médico** antes de que el usuario elija una especialidad.
- **Comandos:** Usar siempre **`pnpm`** para instalar dependencias, correr Vite, lint y Prettier.

## 3. Principios SOLID y Patrones de Diseño (React)

- **SRP (Responsabilidad Única):** Separar claramente obtención de datos (`*Api.js`), lógica/estado (`use*.js`) y renderizado (`*.jsx`). No mezclar `fetch`/axios dentro de componentes visuales.
- **OCP (Abierto/Cerrado):** Crear componentes reutilizables extensibles por `props` y `children` (composición) antes que llenarlos de condicionales específicos para un solo caso.
- **LSP (Sustitución de Liskov):** Si un componente envuelve o reemplaza a un elemento base (ej: botón, input, tabla), debe respetar el contrato de props esperado sin romper su uso estándar.
- **ISP (Segregación de Interfaces):** Pasar a cada componente únicamente las props que realmente usa; evitar pasar el objeto completo del usuario o del turno cuando solo necesita `id` o `nombre`.
- **DIP (Inversión de Dependencias):** Los componentes no deben depender de detalles de la librería HTTP ni de la URL exacta del backend; consumen funciones/servicios desacoplados (`*Api.js`) y custom hooks.
- **Patrones recomendados en React:**
  - **Custom Hooks** para extraer estado y efectos reutilizables.
  - **Container / Presentational** (separar la página que coordina el hook de los componentes puros que solo renderizan UI).
  - **Composition** (`children`, slots) en lugar de herencia o props booleanas infinitas.
  - **Service Layer** en `*Api.js` para centralizar requests y transformación de errores.

## 4. Roles y Seguridad en Cliente

- Los únicos roles son **`ADMINISTRADOR`**, **`MEDICO`** y **`PACIENTE`**. Mostrar u ocultar vistas y botones según el rol del usuario, pero **nunca confiar en el frontend como barrera de seguridad**: la validación real vive en el backend.
- Evitar `dangerouslySetInnerHTML` y no guardar secretos ni API keys privadas en el código del cliente.
- No ejecutar comandos destructivos en terminal sin confirmación previa.
