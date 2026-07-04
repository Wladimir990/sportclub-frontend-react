// src/pages/coach/MySchedulePage.jsx
// Flujo Coach #6 - Mi Horario
import { useEffect, useState } from 'react';
import { coachService } from '../../api/coachService';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import { labelDia, formatHora } from '../../utils/roles';
import { toastError } from '../../utils/alerts';

export default function MySchedulePage() {
  const [horarios, setHorarios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function cargar() {
      setLoading(true);
      try {
        const data = await coachService.mySchedules();
        setHorarios(data.data || data || []);
      } catch (err) {
        toastError(err.message || 'No se pudo cargar tu horario.');
      } finally {
        setLoading(false);
      }
    }
    cargar();
  }, []);

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'sport', label: 'Deporte', render: (h) => h.sportRoom?.sport?.name || h.sport?.name || '—' },
    { key: 'room', label: 'Sala', render: (h) => h.sportRoom?.room?.name || h.room?.name || '—' },
    { key: 'day_of_week', label: 'Día', render: (h) => labelDia(h.day_of_week) },
    { key: 'start_time', label: 'Inicio', render: (h) => formatHora(h.start_time) },
    { key: 'end_time', label: 'Término', render: (h) => formatHora(h.end_time) },
  ];

  return (
    <div>
      <PageHeader title="Mi Horario" subtitle="Bloques horarios de tus clases durante la semana." />
      <DataTable columns={columns} rows={horarios} loading={loading} emptyText="No tienes horarios asignados todavía." />
    </div>
  );
}
