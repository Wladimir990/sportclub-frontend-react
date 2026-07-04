// src/api/sportsService.js
// Flujo Admin #4 - Gestión de Deportes
import { http } from './http';

export const sportsService = {
  getAll: () => http.get('/api/sports'),
  getById: (id) => http.get(`/api/sports/${id}`),
  create: (payload) => http.post('/api/sports', payload),
  update: (id, payload) => http.put(`/api/sports/${id}`, payload),
  remove: (id) => http.delete(`/api/sports/${id}`),
};
