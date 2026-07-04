// src/api/coachService.js
// Flujos Coach #5 (Mis Clases) y #6 (Mi Horario)
import { http } from './http';

export const coachService = {
  dashboard: () => http.get('/api/coach/dashboard'),
  myClasses: () => http.get('/api/coach/my-classes'),
  mySchedules: () => http.get('/api/coach/my-schedules'),
  myRooms: () => http.get('/api/coach/my-rooms'),
};
