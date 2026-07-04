# SportClub — Frontend React (Evaluación Sumativa 3)

SPA desarrollada en **React** que consume la API REST del backend
`Backend-ClubDeportivo` (Node.js + Express + Sequelize + SQLite/MySQL, JWT).
Continúa el proyecto de la Evaluación 2 (que estaba en HTML/CSS/JS puro),
ahora migrado completamente a React con las 10 flujos individuales exigidos
por la rúbrica de la Evaluación 3.

## Stack utilizado

- React 19 + Vite
- React Router DOM (rutas y rutas protegidas por rol)
- React-Bootstrap + Bootstrap 5 (UI y `Modal` para formularios)
- SweetAlert2 (confirmaciones, éxito y error — sin uso de `alert()`)
- Fetch API (wrapper propio en `src/api/http.js`)
- Context API de React para el estado de sesión (`AuthContext`)

## Puesta en marcha

```bash
npm install
npm run dev
```

Por defecto la app apunta a `http://localhost:3000` (backend corriendo local).
Para apuntar a un backend desplegado (por ejemplo en AWS), edita el archivo
`.env`:

```
VITE_API_URL=http://TU-IP-O-DOMINIO:3000
```

y reinicia `npm run dev` (o vuelve a correr `npm run build` para producción).
**Importante:** como el backend corre en AWS Academy, la IP pública puede
cambiar al reiniciar la instancia — recuerda actualizar `VITE_API_URL` antes
de cada evaluación/demo.

## Estructura del proyecto

```
src/
├── api/            Servicios que llaman a cada módulo de la API (uno por recurso)
│   ├── http.js              Wrapper fetch: URL base, header Authorization, manejo de errores
│   ├── authService.js       login, register, me, updateMe, changePassword
│   ├── usersService.js      CRUD usuarios (admin)
│   ├── sportsService.js     CRUD deportes
│   ├── roomsService.js      CRUD salas
│   ├── sportRoomsService.js CRUD asignaciones (deporte+sala+coach)
│   ├── schedulesService.js  CRUD horarios
│   ├── coachService.js      mis-clases, mi-horario, mis-salas
│   ├── memberService.js     clases disponibles (rol user)
│   └── reservationsService.js  crear/listar/cancelar reservas
├── context/AuthContext.jsx  Sesión global: usuario, token, login, logout
├── components/              Componentes reutilizables (DataTable, CrudModal,
│                             ProtectedRoute, PageHeader, RoleBadge, PageLoader)
├── layouts/DashboardLayout.jsx  Navbar + sidebar dinámico por rol + <Outlet/>
├── utils/                   roles.js, menuConfig.js, alerts.js (SweetAlert2)
└── pages/
    ├── auth/                Login, Registro
    ├── dashboard/           AdminDashboard, CoachDashboard, UserDashboard
    ├── admin/                UsersPage, SportsPage, RoomsPage, AssignmentsPage, SchedulesPage
    ├── coach/                MyClassesPage, MySchedulePage
    ├── user/                 AvailableClassesPage, MyReservationsPage
    └── profile/ProfilePage.jsx
```

## Base obligatoria (debe seguir operativa)

- **Login** — `pages/auth/Login.jsx` (`POST /api/auth/login`)
- **Registro de usuario** — `pages/auth/Register.jsx` (`POST /api/auth/register`)
- **Gestión de Usuarios (CRUD)** — `pages/admin/UsersPage.jsx` (solo admin)
- **Rutas protegidas** — `components/ProtectedRoute.jsx` + `App.jsx`
- **Gestión de roles** — redirección automática a `/admin`, `/coach` o `/usuario`
  según `usuario.role`, tanto en login como al intentar acceder a una ruta
  que no corresponde.

## Los 10 flujos individuales

| # | Flujo | Rol | Página | Responsable |
|---|-------|-----|--------|-------------|
| 1 | Gestión de Salas | Admin | `pages/admin/RoomsPage.jsx` | Persona A |
| 2 | Gestión de Asignaciones (Deporte+Sala+Coach) | Admin | `pages/admin/AssignmentsPage.jsx` | Persona B |
| 3 | Gestión de Horarios | Admin | `pages/admin/SchedulesPage.jsx` | Persona B |
| 4 | Gestión de Deportes | Admin | `pages/admin/SportsPage.jsx` | Persona A |
| 5 | Mis Clases | Coach | `pages/coach/MyClassesPage.jsx` | Persona A |
| 6 | Mi Horario | Coach | `pages/coach/MySchedulePage.jsx` | Persona A |
| 7 | Clases Disponibles | Usuario | `pages/user/AvailableClassesPage.jsx` | Persona B |
| 8 | Crear Reserva | Usuario | botón "Reservar" dentro de `AvailableClassesPage.jsx` | Persona B |
| 9 | Mis Reservas / Cancelar Reserva | Usuario | `pages/user/MyReservationsPage.jsx` | Persona B |
| 10 | Mi Perfil | Todos los roles | `pages/profile/ProfilePage.jsx` | Persona A |

> Reemplaza "Persona A" / "Persona B" por los nombres reales de cada
> integrante antes de entregar (lo pide la pauta: "Distribución de los
> flujos desarrollados por cada integrante"). La división completa —
> incluyendo el porqué de cada archivo asignado — está en
> `DISTRIBUCION_EQUIPO.md`.

Los 10 flujos ya están implementados y funcionales en este repositorio.
El trabajo en equipo consiste en que cada integrante estudie, pruebe y
esté en condiciones de defender técnicamente los 5 flujos que le
corresponden (el docente puede preguntar sobre cualquiera de ellos
durante la revisión funcional).

## Usuarios de prueba (entregados por el backend)

| Email | Contraseña | Rol |
|---|---|---|
| admin1@demo.cl | 12345678 | admin |
| coach1@demo.cl | 12345678 | coach |
| usuario1@demo.cl | 12345678 | user |

## Notas técnicas

- Todas las operaciones CRUD refrescan la tabla llamando de nuevo al
  endpoint tras crear/editar/eliminar (sin recargar la página).
- Los formularios de creación/edición usan un `Modal` de React-Bootstrap
  reutilizable (`CrudModal`), y las confirmaciones/errores usan SweetAlert2
  (`utils/alerts.js`), nunca `alert()`.
- El día de la semana en Horarios se guarda como entero 1–7
  (1 = Lunes ... 7 = Domingo); ajustar `utils/roles.js` si el backend usa
  otra convención.
- El backend **no debe modificarse** (restricción de la evaluación); todo
  el trabajo se hizo exclusivamente en este frontend.

## Despliegue en AWS

Pendiente: se entregará enlace una vez publicada la instancia en AWS
Academy. Mientras tanto, la app corre localmente contra el backend clonado
desde `https://github.com/Wladimir990/Backend-ClubDeportivo.git`.
