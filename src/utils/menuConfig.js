// src/utils/menuConfig.js
// Define los ítems del menú lateral según el rol del usuario logueado.
// Nombres, iconos y agrupación (PRINCIPAL / CONFIGURACIÓN) alineados al
// proyecto base (mismo lenguaje visual que la versión HTML/CSS original).
export const MENU_ADMIN = [
  {
    titulo: 'PRINCIPAL',
    items: [
      { to: '/admin', label: '📊 Panel Inicio', end: true },
      { to: '/admin/usuarios', label: '👥 Gestionar Usuarios' },
      { to: '/admin/deportes', label: '🏅 Deportes' },
      { to: '/admin/salas', label: '🏟️ Salas' },
      { to: '/admin/asignaciones', label: '🔗 Asignaciones' },
      { to: '/admin/horarios', label: '🗓️ Horarios' },
    ],
  },
  { titulo: 'CONFIGURACIÓN', items: [{ to: '/perfil', label: '👤 Mi Perfil' }] },
];

export const MENU_COACH = [
  {
    titulo: 'PRINCIPAL',
    items: [
      { to: '/coach', label: '📊 Panel Inicio', end: true },
      { to: '/coach/mis-clases', label: '🏋️ Mis Clases' },
      { to: '/coach/mi-horario', label: '🗓️ Mi Horario' },
    ],
  },
  { titulo: 'CONFIGURACIÓN', items: [{ to: '/perfil', label: '👤 Mi Perfil' }] },
];

export const MENU_USER = [
  {
    titulo: 'PRINCIPAL',
    items: [
      { to: '/usuario', label: '📊 Panel Inicio', end: true },
      { to: '/usuario/clases', label: '🤸 Clases Disponibles' },
      { to: '/usuario/mis-reservas', label: '📅 Mis Reservas' },
    ],
  },
  { titulo: 'CONFIGURACIÓN', items: [{ to: '/perfil', label: '👤 Mi Perfil' }] },
];

export const MENU_BY_ROLE = {
  admin: MENU_ADMIN,
  coach: MENU_COACH,
  user: MENU_USER,
};
