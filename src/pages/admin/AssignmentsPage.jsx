// src/pages/admin/AssignmentsPage.jsx
// Flujo Admin #2 - Gestión de Asignaciones (Deporte + Sala + Coach)
// Combina 3 fuentes de datos (sports, rooms, users con role=coach) para
// armar los selects del formulario, ya que el backend no expone un
// endpoint separado de "coaches": se filtra desde /api/users.
import { useEffect, useState, useCallback } from 'react';
import { Form, Row, Col, Badge } from 'react-bootstrap';
import { sportRoomsService } from '../../api/sportRoomsService';
import { sportsService } from '../../api/sportsService';
import { roomsService } from '../../api/roomsService';
import { usersService } from '../../api/usersService';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import CrudModal from '../../components/CrudModal';
import { toastExito, toastError, confirmarEliminar } from '../../utils/alerts';

const VACIO = { id: null, sport_id: '', room_id: '', coach_id: '', observation: '', status: true };

export default function AssignmentsPage() {
  const [items, setItems] = useState([]);
  const [sports, setSports] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [coaches, setCoaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState(VACIO);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const cargar = useCallback(async () => {
    setLoading(true);
    try {
      const [asig, sp, rm, us] = await Promise.all([
        sportRoomsService.getAll(),
        sportsService.getAll(),
        roomsService.getAll(),
        usersService.getAll(),
      ]);
      setItems(asig.data || asig || []);
      setSports(sp.data || sp || []);
      setRooms(rm.data || rm || []);
      setCoaches((us.data || us || []).filter((u) => u.role === 'coach'));
    } catch (err) {
      toastError(err.message || 'No se pudo cargar la información de asignaciones.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const nombreDeporte = (id) => sports.find((s) => s.id === id)?.name || '—';
  const nombreSala = (id) => rooms.find((r) => r.id === id)?.name || '—';
  const nombreCoach = (id) => coaches.find((c) => c.id === id)?.full_name || '—';

  function abrirCrear() {
    setForm(VACIO);
    setError('');
    setShow(true);
  }

  function abrirEditar(item) {
    setForm({
      id: item.id,
      sport_id: item.sport_id,
      room_id: item.room_id,
      coach_id: item.coach_id,
      observation: item.observation || '',
      status: item.status !== false,
    });
    setError('');
    setShow(true);
  }

  async function handleSubmit() {
    setError('');
    if (!form.sport_id || !form.room_id || !form.coach_id) {
      setError('Debes seleccionar deporte, sala y coach.');
      return;
    }
    const payload = {
      sport_id: Number(form.sport_id),
      room_id: Number(form.room_id),
      coach_id: Number(form.coach_id),
      observation: form.observation.trim(),
      status: form.status,
    };

    setSaving(true);
    try {
      if (form.id) {
        await sportRoomsService.update(form.id, payload);
        toastExito('Asignación actualizada correctamente.');
      } else {
        await sportRoomsService.create(payload);
        toastExito('Asignación creada correctamente.');
      }
      setShow(false);
      cargar();
    } catch (err) {
      setError(err.message || 'Error al guardar la asignación.');
    } finally {
      setSaving(false);
    }
  }

  async function handleEliminar(item) {
    const ok = await confirmarEliminar('esta asignación');
    if (!ok) return;
    try {
      await sportRoomsService.remove(item.id);
      toastExito('Asignación eliminada.');
      cargar();
    } catch (err) {
      toastError(err.message || 'No se pudo eliminar la asignación.');
    }
  }

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'sport_id', label: 'Deporte', render: (i) => nombreDeporte(i.sport_id) },
    { key: 'room_id', label: 'Sala', render: (i) => nombreSala(i.room_id) },
    { key: 'coach_id', label: 'Coach', render: (i) => nombreCoach(i.coach_id) },
    {
      key: 'status',
      label: 'Estado',
      render: (i) => <Badge bg={i.status !== false ? 'success' : 'secondary'}>{i.status !== false ? 'Activa' : 'Inactiva'}</Badge>,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Gestión de Asignaciones"
        subtitle="Asocia un deporte a una sala y un coach responsable."
        actionLabel="Nueva asignación"
        onAction={abrirCrear}
      />

      <DataTable
        columns={columns}
        rows={items}
        loading={loading}
        emptyText="Aún no hay asignaciones creadas."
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
        title={form.id ? 'Editar Asignación' : 'Nueva Asignación'}
        onSubmit={handleSubmit}
        saving={saving}
        error={error}
      >
        <Row className="g-3">
          <Col md={4}>
            <Form.Group>
              <Form.Label>Deporte</Form.Label>
              <Form.Select
                value={form.sport_id}
                onChange={(e) => setForm((f) => ({ ...f, sport_id: e.target.value }))}
              >
                <option value="">Selecciona...</option>
                {sports.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Sala</Form.Label>
              <Form.Select
                value={form.room_id}
                onChange={(e) => setForm((f) => ({ ...f, room_id: e.target.value }))}
              >
                <option value="">Selecciona...</option>
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Coach</Form.Label>
              <Form.Select
                value={form.coach_id}
                onChange={(e) => setForm((f) => ({ ...f, coach_id: e.target.value }))}
              >
                <option value="">Selecciona...</option>
                {coaches.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.full_name}
                  </option>
                ))}
              </Form.Select>
              {coaches.length === 0 && (
                <Form.Text className="text-danger">No hay usuarios con rol Coach todavía.</Form.Text>
              )}
            </Form.Group>
          </Col>
          <Col md={8}>
            <Form.Group>
              <Form.Label>Observación</Form.Label>
              <Form.Control
                value={form.observation}
                onChange={(e) => setForm((f) => ({ ...f, observation: e.target.value }))}
              />
            </Form.Group>
          </Col>
          <Col md={4} className="d-flex align-items-end">
            <Form.Check
              type="switch"
              id="assignment-status"
              label="Activa"
              checked={form.status}
              onChange={(e) => setForm((f) => ({ ...f, status: e.target.checked }))}
            />
          </Col>
        </Row>
      </CrudModal>
    </div>
  );
}
