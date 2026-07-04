// src/api/roomsService.js
// Flujo Admin #1 - Gestión de Salas
import { http } from './http';

export const roomsService = {
  getAll: () => http.get('/api/rooms'),
  getById: (id) => http.get(`/api/rooms/${id}`),
  create: (payload) => http.post('/api/rooms', payload),
  update: (id, payload) => http.put(`/api/rooms/${id}`, payload),
  remove: (id) => http.delete(`/api/rooms/${id}`),
};
