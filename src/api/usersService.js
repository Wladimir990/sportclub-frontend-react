// src/api/usersService.js
import { http } from './http';

export const usersService = {
  getAll: () => http.get('/api/users'),
  getById: (id) => http.get(`/api/users/${id}`),
  create: (payload) => http.post('/api/users', payload),
  update: (id, payload) => http.put(`/api/users/${id}`, payload),
  remove: (id) => http.delete(`/api/users/${id}`),
};
