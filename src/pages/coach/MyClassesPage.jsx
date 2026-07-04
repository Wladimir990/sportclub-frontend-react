// src/pages/coach/MyClassesPage.jsx
// Flujo Coach #5 - Mis Clases
import { useEffect, useState } from 'react';
import { coachService } from '../../api/coachService';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import { toastError } from '../../utils/alerts';

export default function MyClassesPage() {
  const [clases, setClases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function cargar() {
      setLoading(true);
      try {
        const data = await coachService.myClasses();
        setClases(data.data || data || []);
      } catch (err) {
        toastError(err.message || 'No se pudieron cargar tus clases.');
      } finally {
        setLoading(false);
      }
    }
    cargar();
  }, []);

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'sport', label: 'Deporte', render: (c) => c.sport?.name || c.sport_name || '—' },
    { key: 'room', label: 'Sala', render: (c) => c.room?.name || c.room_name || '—' },
    { key: 'observation', label: 'Observación', render: (c) => c.observation || '—' },
  ];

  return (
    <div>
      <PageHeader title="Mis Clases" subtitle="Deportes y salas que tienes asignados como coach." />
      <DataTable columns={columns} rows={clases} loading={loading} emptyText="No tienes clases asignadas todavía." />
    </div>
  );
}
