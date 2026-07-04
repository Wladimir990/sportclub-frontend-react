// src/pages/admin/SchedulesPage.jsx
// Flujo Admin #3 - Gestión de Horarios (class_schedules)
import { useEffect, useState, useCallback } from 'react';
import { Form, Row, Col, Badge } from 'react-bootstrap';
import { schedulesService } from '../../api/schedulesService';
import { sportRoomsService } from '../../api/sportRoomsService';
import { sportsService } from '../../api/sportsService';
import { roomsService } from '../../api/roomsService';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import CrudModal from '../../components/CrudModal';
import { DIAS_SEMANA, labelDia, formatHora } from '../../utils/roles';
import { toastExito, toastError, confirmarEliminar } from '../../utils/alerts';

const VACIO = { id: null, sport_room_id: '', day_of_week: '', start_time: '', end_time: '', status: true };

export default function SchedulesPage() {
  const [items, setItems] = useState([]);
  const [asignaciones, setAsignaciones] = useState([]);
  const [sports, setSports] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState(VACIO);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const cargar = useCallback(async () => {
    setLoading(true);
    try {
      const [hor, asig, sp, rm] = await Promise.all([
        schedulesService.getAll(),
        sportRoomsService.getAll(),
        sportsService.getAll(),
        roomsService.getAll(),
      ]);
      setItems(hor.data || hor || []);
      setAsignaciones(asig.data || asig || []);
      setSports(sp.data || sp || []);
      setRooms(rm.data || rm || []);
    } catch (err) {
      toastError(err.message || 'No se pudo cargar la información de horarios.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  function labelAsignacion(asigId) {
    const a = asignaciones.find((x) => x.id === asigId);
    if (!a) return `Asignación #${asigId}`;
    const deporte = sports.find((s) => s.id === a.sport_id)?.name || '—';
    const sala = rooms.find((r) => r.id === a.room_id)?.name || '—';
    return `${deporte} · ${sala}`;
  }

  function abrirCrear() {
    setForm(VACIO);
    setError('');
    setShow(true);
  }

  function abrirEditar(item) {
    setForm({
      id: item.id,
      sport_room_id: item.sport_room_id,
      day_of_week: item.day_of_week,
      start_time: (item.start_time || '').slice(0, 5),
      end_time: (item.end_time || '').slice(0, 5),
      status: item.status !== false,
    });
    setError('');
    setShow(true);
  }

  async function handleSubmit() {
    setError('');
    if (!form.sport_room_id || !form.day_of_week || !form.start_time || !form.end_time) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    if (form.start_time >= form.end_time) {
      setError('La hora de inicio debe ser anterior a la hora de término.');
      return;
    }
    const payload = {
      sport_room_id: Number(form.sport_room_id),
      day_of_week: Number(form.day_of_week),
      start_time: `${form.start_time}:00`,
      end_time: `${form.end_time}:00`,
      status: form.status,
    };

    setSaving(true);
    try {
      if (form.id) {
        await schedulesService.update(form.id, payload);
        toastExito('Horario actualizado correctamente.');
      } else {
        await schedulesService.create(payload);
        toastExito('Horario creado correctamente.');
      }
      setShow(false);
      cargar();
    } catch (err) {
      setError(err.message || 'Error al guardar el horario.');
    } finally {
      setSaving(false);
    }
  }

  async function handleEliminar(item) {
    const ok = await confirmarEliminar('este horario');
    if (!ok) return;
    try {
      await schedulesService.remove(item.id);
      toastExito('Horario eliminado.');
      cargar();
    } catch (err) {
      toastError(err.message || 'No se pudo eliminar el horario.');
    }
  }

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'sport_room_id', label: 'Deporte / Sala', render: (i) => labelAsignacion(i.sport_room_id) },
    { key: 'day_of_week', label: 'Día', render: (i) => labelDia(i.day_of_week) },
    { key: 'start_time', label: 'Inicio', render: (i) => formatHora(i.start_time) },
    { key: 'end_time', label: 'Término', render: (i) => formatHora(i.end_time) },
    {
      key: 'status',
      label: 'Estado',
      render: (i) => <Badge bg={i.status !== false ? 'success' : 'secondary'}>{i.status !== false ? 'Activo' : 'Inactivo'}</Badge>,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Gestión de Horarios"
        subtitle="Define el día y horario de cada clase (asociada a una asignación deporte+sala+coach)."
        actionLabel="Nuevo horario"
        onAction={abrirCrear}
      />

      <DataTable
        columns={columns}
        rows={items}
        loading={loading}
        emptyText="Aún no hay horarios creados."
        actions={(item) => (
          <>
            <button className="btn btn-sm btn-warning me-2" onClick={() => abrirEditar(item)}>
              Editar
            </button>
            <button className="btn btn-sm btn-danger" onClick={() => handleEliminar(item)}>
              Eliminar
            </button>
          </>
        )}
      />

      <CrudModal
        show={show}
        onHide={() => setShow(false)}
        title={form.id ? 'Editar Horario' : 'Nuevo Horario'}
        onSubmit={handleSubmit}
        saving={saving}
        error={error}
      >
        <Row className="g-3">
          <Col md={12}>
            <Form.Group>
              <Form.Label>Asignación (Deporte + Sala)</Form.Label>
              <Form.Select
                value={form.sport_room_id}
                onChange={(e) => setForm((f) => ({ ...f, sport_room_id: e.target.value }))}
              >
                <option value="">Selecciona...</option>
                {asignaciones.map((a) => (
                  <option key={a.id} value={a.id}>
                    {labelAsignacion(a.id)}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Día</Form.Label>
              <Form.Select
                value={form.day_of_week}
                onChange={(e) => setForm((f) => ({ ...f, day_of_week: e.target.value }))}
              >
                <option value="">Selecciona...</option>
                {DIAS_SEMANA.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Hora inicio</Form.Label>
              <Form.Control
                type="time"
                value={form.start_time}
                onChange={(e) => setForm((f) => ({ ...f, start_time: e.target.value }))}
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Hora término</Form.Label>
              <Form.Control
                type="time"
                value={form.end_time}
                onChange={(e) => setForm((f) => ({ ...f, end_time: e.target.value }))}
              />
            </Form.Group>
          </Col>
          <Col md={12}>
            <Form.Check
              type="switch"
              id="schedule-status"
              label="Activo"
              checked={form.status}
              onChange={(e) => setForm((f) => ({ ...f, status: e.target.checked }))}
            />
          </Col>
        </Row>
      </CrudModal>
    </div>
  );
}
