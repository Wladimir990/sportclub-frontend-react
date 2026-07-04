// src/pages/admin/RoomsPage.jsx
// Flujo Admin #1 - Gestión de Salas
import { useEffect, useState, useCallback } from 'react';
import { Form, Row, Col, Badge } from 'react-bootstrap';
import { roomsService } from '../../api/roomsService';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import CrudModal from '../../components/CrudModal';
import { toastExito, toastError, confirmarEliminar } from '../../utils/alerts';

const VACIO = {
  id: null,
  name: '',
  description: '',
  capacity: '',
  location: '',
  observation: '',
  image_url: '',
  status: true,
};

export default function RoomsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState(VACIO);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const cargar = useCallback(async () => {
    setLoading(true);
    try {
      const data = await roomsService.getAll();
      setItems(data.data || data || []);
    } catch (err) {
      toastError(err.message || 'No se pudo cargar la lista de salas.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  function abrirCrear() {
    setForm(VACIO);
    setError('');
    setShow(true);
  }

  function abrirEditar(item) {
    setForm({
      id: item.id,
      name: item.name,
      description: item.description || '',
      capacity: item.capacity || '',
      location: item.location || '',
      observation: item.observation || '',
      image_url: item.image_url || '',
      status: item.status !== false,
    });
    setError('');
    setShow(true);
  }

  async function handleSubmit() {
    setError('');
    if (!form.name.trim() || !form.capacity) {
      setError('Nombre y capacidad son obligatorios.');
      return;
    }
    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      capacity: Number(form.capacity),
      location: form.location.trim(),
      observation: form.observation.trim(),
      image_url: form.image_url.trim(),
      status: form.status,
    };

    setSaving(true);
    try {
      if (form.id) {
        await roomsService.update(form.id, payload);
        toastExito('Sala actualizada correctamente.');
      } else {
        await roomsService.create(payload);
        toastExito('Sala creada correctamente.');
      }
      setShow(false);
      cargar();
    } catch (err) {
      setError(err.message || 'Error al guardar la sala.');
    } finally {
      setSaving(false);
    }
  }

  async function handleEliminar(item) {
    const ok = await confirmarEliminar(`la sala "${item.name}"`);
    if (!ok) return;
    try {
      await roomsService.remove(item.id);
      toastExito('Sala eliminada.');
      cargar();
    } catch (err) {
      toastError(err.message || 'No se pudo eliminar la sala.');
    }
  }

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Nombre' },
    { key: 'location', label: 'Ubicación' },
    { key: 'capacity', label: 'Capacidad' },
    {
      key: 'status',
      label: 'Estado',
      render: (i) => <Badge bg={i.status !== false ? 'success' : 'secondary'}>{i.status !== false ? 'Activa' : 'Inactiva'}</Badge>,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Gestión de Salas"
        subtitle="Administra las salas disponibles del club."
        actionLabel="Nueva sala"
        onAction={abrirCrear}
      />

      <DataTable
        columns={columns}
        rows={items}
        loading={loading}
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
        title={form.id ? 'Editar Sala' : 'Nueva Sala'}
        onSubmit={handleSubmit}
        saving={saving}
        error={error}
      >
        <Row className="g-3">
          <Col md={7}>
            <Form.Group>
              <Form.Label>Nombre</Form.Label>
              <Form.Control value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            </Form.Group>
          </Col>
          <Col md={5}>
            <Form.Group>
              <Form.Label>Capacidad</Form.Label>
              <Form.Control
                type="number"
                min="1"
                value={form.capacity}
                onChange={(e) => setForm((f) => ({ ...f, capacity: e.target.value }))}
              />
            </Form.Group>
          </Col>
          <Col md={12}>
            <Form.Group>
              <Form.Label>Ubicación</Form.Label>
              <Form.Control
                value={form.location}
                onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
              />
            </Form.Group>
          </Col>
          <Col md={12}>
            <Form.Group>
              <Form.Label>Descripción</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              />
            </Form.Group>
          </Col>
          <Col md={12}>
            <Form.Group>
              <Form.Label>URL de imagen (opcional)</Form.Label>
              <Form.Control
                value={form.image_url}
                onChange={(e) => setForm((f) => ({ ...f, image_url: e.target.value }))}
              />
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
              id="room-status"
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
