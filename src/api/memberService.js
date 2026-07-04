// src/api/memberService.js
// Flujo Usuario #7 - Clases Disponibles
import { http } from './http';

export const memberService = {
  dashboard: () => http.get('/api/member/dashboard'),
  classes: () => http.get('/api/member/classes'),
  classById: (id) => http.get(`/api/member/classes/${id}`),
  sports: () => http.get('/api/member/sports'),
  rooms: () => http.get('/api/member/rooms'),
};
