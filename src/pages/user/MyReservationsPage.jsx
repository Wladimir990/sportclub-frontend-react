// src/pages/user/MyReservationsPage.jsx
// Flujo Usuario #9 - Mis Reservas / Cancelar Reserva
import { useEffect, useState } from 'react';
import { Badge } from 'react-bootstrap';
import { reservationsService } from '../../api/reservationsService';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import { formatFecha } from '../../utils/roles';
import { toastExito, toastError, confirmarAccion } from '../../utils/alerts';

function esCancelada(status) {
  return ['cancelled', 'cancelada', 'canceled'].includes(String(status).toLowerCase());
}

export default function MyReservationsPage() {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelando, setCancelando] = useState(null);

  async function cargar() {
    setLoading(true);
    try {
      const data = await reservationsService.myReservations();
      setReservas(data.data || data || []);
    } catch (err) {
      toastError(err.message || 'No se pudieron cargar tus reservas.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  async function handleCancelar(reserva) {
    const ok = await confirmarAccion('Cancelar reserva', '¿Seguro que deseas cancelar esta reserva?');
    if (!ok) return;

    setCancelando(reserva.id);
    try {
      await reservationsService.cancel(reserva.id);
      toastExito('Reserva cancelada.');
      cargar();
    } catch (err) {
      toastError(err.message || 'No se pudo cancelar la reserva.');
    } finally {
      setCancelando(null);
    }
  }

  const columns = [
    { key: 'id', label: 'ID' },
    {
      key: 'clase',
      label: 'Clase',
      render: (r) => {
        const sr = r.classSchedule?.sportRoom || r.class_schedule?.sportRoom;
        if (!sr) return `Clase #${r.class_schedule_id}`;
        return `${sr.sport?.name || '—'} · ${sr.room?.name || '—'}`;
      },
    },
    { key: 'createdAt', label: 'Fecha reserva', render: (r) => formatFecha(r.createdAt || r.created_at) },
    {
      key: 'status',
      label: 'Estado',
      render: (r) => (
        <Badge bg={esCancelada(r.status) ? 'secondary' : 'success'}>
          {esCancelada(r.status) ? 'Cancelada' : 'Activa'}
        </Badge>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Mis Reservas" subtitle="Revisa el estado de tus reservas y cancela si lo necesitas." />

      <DataTable
        columns={columns}
        rows={reservas}
        loading={loading}
        emptyText="Aún no tienes reservas."
        actions={(r) =>
          !esCancelada(r.status) && (
            <button
              className="btn btn-sm btn-danger"
              disabled={cancelando === r.id}
              onClick={() => handleCancelar(r)}
            >
              {cancelando === r.id ? 'Cancelando...' : 'Cancelar'}
            </button>
          )
        }
      />
    </div>
  );
}
