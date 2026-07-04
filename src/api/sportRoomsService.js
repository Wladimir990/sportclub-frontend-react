// src/api/sportRoomsService.js
// Flujo Admin #2 - Gestión de Asignaciones (Deporte + Sala + Coach)
import { http } from './http';

export const sportRoomsService = {
  getAll: () => http.get('/api/sport-rooms'),
  getById: (id) => http.get(`/api/sport-rooms/${id}`),
  create: (payload) => http.post('/api/sport-rooms', payload),
  update: (id, payload) => http.put(`/api/sport-rooms/${id}`, payload),
  remove: (id) => http.delete(`/api/sport-rooms/${id}`),
};
