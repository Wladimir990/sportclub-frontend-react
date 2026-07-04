// src/utils/roles.js
// Constantes compartidas: mapa de rutas por rol, colores de rol y días de la semana.

export const ROUTE_BY_ROLE = {
  admin: '/admin',
  coach: '/coach',
  user: '/usuario',
};

export const ROLE_LABEL = {
  admin: 'Administrador',
  coach: 'Coach',
  user: 'Usuario',
};

export const ROLE_VARIANT = {
  admin: 'danger',
  coach: 'primary',
  user: 'success',
};

// Días de la semana. day_of_week se guarda como entero 1-7 (Lunes=1 ... Domingo=7).
export const DIAS_SEMANA = [
  { value: 1, label: 'Lunes' },
  { value: 2, label: 'Martes' },
  { value: 3, label: 'Miércoles' },
  { value: 4, label: 'Jueves' },
  { value: 5, label: 'Viernes' },
  { value: 6, label: 'Sábado' },
  { value: 7, label: 'Domingo' },
];

export function labelDia(numero) {
  return DIAS_SEMANA.find((d) => d.value === Number(numero))?.label || `Día ${numero}`;
}

export function formatFecha(str) {
  if (!str) return '—';
  const f = new Date(str);
  if (isNaN(f)) return '—';
  return `${String(f.getDate()).padStart(2, '0')}/${String(f.getMonth() + 1).padStart(2, '0')}/${f.getFullYear()}`;
}

export function formatHora(str) {
  if (!str) return '—';
  // El backend entrega horas en formato HH:MM:SS; se muestran como HH:MM
  return String(str).slice(0, 5);
}
