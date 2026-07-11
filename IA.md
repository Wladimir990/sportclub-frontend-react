# Uso de Inteligencia Artificial — Evaluación Sumativa 3

**Estudiante:** Saud Wladimir Cofré Encina
**Modalidad:** Trabajo individual

Se permitió el uso de herramientas de IA como apoyo al desarrollo, según lo
indicado en la pauta de la evaluación. A continuación se documenta el
proceso, tal como se hizo en la Evaluación 2.

Este proyecto se presenta en **modalidad individual**, por lo que implementé
los 10 flujos disponibles (los 4 de Administración, los 2 de Coach, los 3
de Usuario y Mi Perfil), tal como exige la pauta para quienes trabajan
solos.

## Proceso de trabajo con IA

1. **Generar base:** se solicitó a la IA una estructura inicial del
   proyecto React (servicios de API, contexto de autenticación, rutas
   protegidas, layout con sidebar por rol) tomando como referencia la
   lógica ya implementada y aprobada en la Evaluación 2 (login, roles,
   CRUD de usuarios) y los endpoints documentados en el informe técnico
   del backend.
2. **Analizar:** se revisó cada archivo generado para confirmar que
   correspondiera exactamente a los endpoints reales del backend
   (`/api/sports`, `/api/rooms`, `/api/sport-rooms`, `/api/class-schedules`,
   `/api/coach/*`, `/api/member/*`, `/api/reservations`).
3. **Corregir:** se ajustaron nombres de campos, validaciones y mensajes
   para que coincidan con el modelo de datos real (`sport_id`, `room_id`,
   `coach_id`, `day_of_week`, `start_time`, `end_time`, etc.).
4. **Probar:** se debe ejecutar `npm run dev` con el backend activo y
   validar cada uno de los 10 flujos antes de la presentación final.

## Lo que se trabajó de forma independiente / debe verificarse antes de entregar

- Confirmar la convención real de `day_of_week` que usa el backend
  (se asumió 1=Lunes...7=Domingo) y ajustar `src/utils/roles.js` si es
  distinta.
- Confirmar el nombre exacto de los campos que devuelven
  `/api/coach/my-classes`, `/api/coach/my-schedules`, `/api/member/classes`
  y `/api/reservations/my-reservations` (se asumieron relaciones anidadas
  `sport`, `room`, `classSchedule`; puede requerir ajuste según la
  respuesta real del backend).
- Probar el flujo completo de reserva y cancelación con un usuario de
  prueba antes de la presentación.
- Actualizar `VITE_API_URL` en `.env` con la URL real de AWS al desplegar.
