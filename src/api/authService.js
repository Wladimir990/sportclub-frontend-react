// src/api/authService.js
// Servicio de autenticación: login, registro público y perfil propio (/api/auth/me).
import { http } from './http';

export const authService = {
  login: (email, password) =>
    http.post('/api/auth/login', { email, password }, { auth: false }),

  register: (payload) =>
    http.post('/api/auth/register', payload, { auth: false }),

  me: () => http.get('/api/auth/me'),

  updateMe: (payload) => http.put('/api/auth/me', payload),

  changePassword: (current_password, new_password) =>
    http.put('/api/auth/me/password', { current_password, new_password }),
};
