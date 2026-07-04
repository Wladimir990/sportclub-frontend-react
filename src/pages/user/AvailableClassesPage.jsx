// src/pages/user/AvailableClassesPage.jsx
// Flujo Usuario #7 - Clases Disponibles
// Flujo Usuario #8 - Crear Reserva (botón "Reservar" en cada fila)
//
// El backend devuelve /api/member/classes como una lista de asignaciones
// (deporte + sala + coach), cada una con un arreglo `schedules` anidado.
// Para reservar se necesita el id de un horario puntual (class_schedule_id),
// así que aquí se "aplana" la respuesta a una fila por cada bloque horario.
import { useEffect, useState } from 'react';
import { memberService } from '../../api/memberService';
import { reservationsService } from '../../api/reservationsService';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import { labelDia, formatHora } from '../../utils/roles';
import { toastExito, toastError, confirmarAccion } from '../../utils/alerts';

function aplanarClases(sportRooms) {
  const filas = [];
  sportRooms.forEach((sr) => {
    (sr.schedules || []).forEach((sch) => {
      filas.push({
        id: sch.id, // class_schedule_id, lo que espera POST /api/reservations
        sportName: sr.sport?.name || '—',
        roomName: sr.room?.name || '—',
        day_of_week: sch.day_of_week,
        start_time: sch.start_time,
        end_time: sch.end_time,
      });
    });
  });
  return filas;
}

export default function AvailableClassesPage() {
  const [clases, setClases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reservando, setReservando] = useState(null);

  async function cargar() {
    setLoading(true);
    try {
      const data = await memberService.classes();
      setClases(aplanarClases(data.data || data || []));
    } catch (err) {
      toastError(err.message || 'No se pudieron cargar las clases disponibles.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  async function handleReservar(clase) {
    const ok = await confirmarAccion('Confirmar reserva', `¿Deseas reservar tu cupo en ${clase.sportName}?`);
    if (!ok) return;

    setReservando(clase.id);
    try {
      await reservationsService.create(clase.id);
      toastExito('Reserva creada correctamente.');
      cargar();
    } catch (err) {
      toastError(err.message || 'No se pudo crear la reserva.');
    } finally {
      setReservando(null);
    }
  }

  const columns = [
    { key: 'sportName', label: 'Deporte' },
    { key: 'roomName', label: 'Sala' },
    { key: 'day_of_week', label: 'Día', render: (c) => labelDia(c.day_of_week) },
    { key: 'start_time', label: 'Inicio', render: (c) => formatHora(c.start_time) },
    { key: 'end_time', label: 'Término', render: (c) => formatHora(c.end_time) },
  ];

  return (
    <div>
      <PageHeader title="Clases Disponibles" subtitle="Elige un horario y reserva tu cupo con un clic." />

      <DataTable
        columns={columns}
        rows={clases}
        loading={loading}
        emptyText="No hay clases disponibles por el momento."
        actions={(clase) => (
          <button
            className="btn btn-sm text-white"
            style={{ background: 'var(--brand-purple)' }}
            disabled={reservando === clase.id}
            onClick={() => handleReservar(clase)}
          >
            {reservando === clase.id ? 'Reservando...' : 'Reservar'}
          </button>
        )}
      />
    </div>
  );
}
