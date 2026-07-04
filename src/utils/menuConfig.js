// src/utils/menuConfig.js
// Define los ítems del menú lateral según el rol del usuario logueado.
export const MENU_ADMIN = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/usuarios', label: 'Usuarios' },
  { to: '/admin/deportes', label: 'Deportes' },
  { to: '/admin/salas', label: 'Salas' },
  { to: '/admin/asignaciones', label: 'Asignaciones' },
  { to: '/admin/horarios', label: 'Horarios' },
  { to: '/perfil', label: 'Mi Perfil' },
];

export const MENU_COACH = [
  { to: '/coach', label: 'Dashboard', end: true },
  { to: '/coach/mis-clases', label: 'Mis Clases' },
  { to: '/coach/mi-horario', label: 'Mi Horario' },
  { to: '/perfil', label: 'Mi Perfil' },
];

export const MENU_USER = [
  { to: '/usuario', label: 'Dashboard', end: true },
  { to: '/usuario/clases', label: 'Clases Disponibles' },
  { to: '/usuario/mis-reservas', label: 'Mis Reservas' },
  { to: '/perfil', label: 'Mi Perfil' },
];

export const MENU_BY_ROLE = {
  admin: MENU_ADMIN,
  coach: MENU_COACH,
  user: MENU_USER,
};
