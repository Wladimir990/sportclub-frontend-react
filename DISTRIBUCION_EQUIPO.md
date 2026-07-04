# Distribución de flujos y flujo de trabajo en equipo

Este documento existe porque la pauta de la Evaluación 3 pide explícitamente
que la entrega incluya la "distribución de los flujos desarrollados por cada
integrante", y porque el criterio **Trabajo en equipo y distribución de
responsabilidades** se evalúa con evidencia real (commits, capacidad de
explicar el propio código), no solo con que el proyecto funcione.

## 1. Por qué se dividió así

Reglas usadas para repartir los 10 flujos:

1. **Un archivo, un dueño.** Cada página `.jsx` la toca una sola persona.
   Así se puede trabajar en paralelo sin merge conflicts.
2. **Carga pareja.** Se compensó complejidad: Asignaciones y Horarios son
   CRUD con relaciones (varias tablas relacionadas vía `sport_id`,
   `room_id`, `coach_id`, `sport_room_id`) y por eso van con menos flujos
   "extra"; Deportes y Salas son CRUD de una sola tabla, más simples.
3. **Cobertura de roles.** Nadie se queda encerrado en un solo rol: ambos
   integrantes deben poder hablar de al menos dos roles distintos
   (admin/coach/user) frente al docente.

| Integrante | Flujos asignados | Archivos | Complejidad relativa |
|---|---|---|---|
| **Persona A** | Deportes (4), Salas (1), Mis Clases (5), Mi Horario (6), Mi Perfil (10) | `SportsPage.jsx`, `RoomsPage.jsx`, `MyClassesPage.jsx`, `MySchedulePage.jsx`, `ProfilePage.jsx` | CRUD simple (sin relaciones) + 2 vistas de solo lectura (coach) + perfil con 2 formularios |
| **Persona B** | Asignaciones (2), Horarios (3), Clases Disponibles (7), Crear Reserva (8), Mis Reservas/Cancelar (9) | `AssignmentsPage.jsx`, `SchedulesPage.jsx`, `AvailableClassesPage.jsx`, `MyReservationsPage.jsx` | 2 CRUD relacionales (3 tablas) + ciclo completo de reserva de un usuario (ver → reservar → cancelar) |

Archivos **compartidos** que NO se deben tocar por separado sin avisar al
otro (para evitar conflictos): `App.jsx` (rutas), `utils/menuConfig.js`
(sidebar), `context/AuthContext.jsx`, `api/http.js`. Ya están completos;
si necesitan un ajuste, háganlo juntos o avisen antes de hacer push.

## 2. Flujo de trabajo en Git recomendado

```bash
# Cada integrante clona el mismo repo
git clone https://github.com/<usuario>/<repo>.git
cd sportclub-frontend-react
npm install

# Cada uno crea SU rama de trabajo
git checkout -b feature/persona-a-catalogo-coach-perfil   # Persona A
git checkout -b feature/persona-b-relaciones-reservas     # Persona B

# Trabajan SOLO en los archivos que les corresponden (tabla de arriba)
git add src/pages/admin/SportsPage.jsx src/pages/admin/RoomsPage.jsx ...
git commit -m "feat: pruebas y ajustes en gestion de deportes y salas"

git push origin feature/persona-a-catalogo-coach-perfil

# En GitHub: Pull Request -> revisar -> Merge a main
```

Por qué importa el historial de commits: durante la revisión el docente
puede pedir explicaciones técnicas puntuales a cada integrante. Tener
commits separados por persona (aunque sea sobre un código ya generado)
deja evidencia de quién estudió y validó cada parte, que es justamente lo
que pide el criterio de trabajo en equipo.

## 3. Chuleta técnica por flujo (para defender en la revisión)

**Deportes / Salas (Persona A)** — CRUD directo de una tabla sin relaciones.
`sportsService` / `roomsService` llaman a `/api/sports` y `/api/rooms`
(GET, POST, PUT, DELETE). El modal reutilizable `CrudModal` decide si es
"crear" o "editar" según si `form.id` existe.

**Mis Clases / Mi Horario (Persona A)** — Son de solo lectura: consumen
`GET /api/coach/my-classes` y `GET /api/coach/my-schedules`, que el
backend ya filtra por el coach autenticado (usa el token JWT, no hay que
mandar el id manualmente).

**Mi Perfil (Persona A)** — `GET /api/auth/me` carga los datos;
`PUT /api/auth/me` actualiza nombre/fecha (el email y el rol quedan
deshabilitados a propósito); `PUT /api/auth/me/password` cambia la
contraseña pidiendo la actual.

**Asignaciones (Persona B)** — Es el CRUD más complejo: relaciona
`sport_id` + `room_id` + `coach_id` en una sola fila (`/api/sport-rooms`).
Los "coaches" no tienen endpoint propio: se obtienen filtrando
`GET /api/users` por `role === 'coach'` en el frontend.

**Horarios (Persona B)** — Depende de una Asignación ya creada
(`sport_room_id`), agrega día (`day_of_week`, entero 1–7) y hora
(`start_time`/`end_time`). Valida que la hora de inicio sea menor a la de
término antes de enviar.

**Clases Disponibles + Crear Reserva (Persona B)** — Lista
`GET /api/member/classes` y, al presionar "Reservar", llama
`POST /api/reservations` con `{ class_schedule_id }`. Muestra SweetAlert2
de confirmación antes de reservar.

**Mis Reservas / Cancelar (Persona B)** — Lista
`GET /api/reservations/my-reservations` y cancela con
`PATCH /api/reservations/:id/cancel`. El botón "Cancelar" solo aparece si
la reserva no está ya cancelada.

## 4. Checklist antes de la entrega

- [ ] Reemplazar "Persona A" / "Persona B" por los nombres reales en el
      `README.md`.
- [ ] Cada integrante probó personalmente sus 5 flujos con el backend
      corriendo.
- [ ] Historial de Git muestra commits de ambos integrantes.
- [ ] `VITE_API_URL` en `.env` apunta al backend correcto (local o AWS).
- [ ] Ambos pueden explicar, sin mirar el código, qué endpoint usa cada
      uno de sus 5 flujos.
