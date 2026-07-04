// src/api/reservationsService.js
// Flujos Usuario #8 (Crear Reserva) y #9 (Mis Reservas / Cancelar Reserva)
import { http } from './http';

export const reservationsService = {
  getAll: () => http.get('/api/reservations'),
  myReservations: () => http.get('/api/reservations/my-reservations'),
  create: (class_schedule_id) =>
    http.post('/api/reservations', { class_schedule_id }),
  cancel: (id) => http.patch(`/api/reservations/${id}/cancel`),
};
