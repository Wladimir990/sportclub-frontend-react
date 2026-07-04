// src/api/schedulesService.js
// Flujo Admin #3 - Gestión de Horarios (class_schedules)
import { http } from './http';

export const schedulesService = {
  getAll: () => http.get('/api/class-schedules'),
  getById: (id) => http.get(`/api/class-schedules/${id}`),
  create: (payload) => http.post('/api/class-schedules', payload),
  update: (id, payload) => http.put(`/api/class-schedules/${id}`, payload),
  remove: (id) => http.delete(`/api/class-schedules/${id}`),
};
