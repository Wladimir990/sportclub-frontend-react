// src/pages/admin/SportsPage.jsx
// Flujo Admin #4 - Gestión de Deportes
import { useEffect, useState, useCallback } from 'react';
import { Form, Row, Col, Badge } from 'react-bootstrap';
import { sportsService } from '../../api/sportsService';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import CrudModal from '../../components/CrudModal';
import { toastExito, toastError, confirmarEliminar } from '../../utils/alerts';

const VACIO = { id: null, name: '', objective: '', duration: '', status: true };

export default function SportsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState(VACIO);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const cargar = useCallback(async () => {
    setLoading(true);
    try {
      const data = await sportsService.getAll();
      setItems(data.data || data || []);
    } catch (err) {
      toastError(err.message || 'No se pudo cargar la lista de deportes.');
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
      objective: item.objective || '',
      duration: item.duration || '',
      status: item.status !== false,
    });
    setError('');
    setShow(true);
  }

  async function handleSubmit() {
    setError('');
    if (!form.name.trim()) {
      setError('El nombre del deporte es obligatorio.');
      return;
    }
    const payload = {
      name: form.name.trim(),
      objective: form.objective.trim(),
      duration: Number(form.duration) || 0,
      status: form.status,
    };

    setSaving(true);
    try {
      if (form.id) {
        await sportsService.update(form.id, payload);
        toastExito('Deporte actualizado correctamente.');
      } else {
        await sportsService.create(payload);
        toastExito('Deporte creado correctamente.');
      }
      setShow(false);
      cargar();
    } catch (err) {
      setError(err.message || 'Error al guardar el deporte.');
    } finally {
      setSaving(false);
    }
  }

  async function handleEliminar(item) {
    const ok = await confirmarEliminar(`el deporte "${item.name}"`);
    if (!ok) return;
    try {
      await sportsService.remove(item.id);
      toastExito('Deporte eliminado.');
      cargar();
    } catch (err) {
      toastError(err.message || 'No se pudo eliminar el deporte.');
    }
  }

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Nombre' },
    { key: 'objective', label: 'Objetivo' },
    { key: 'duration', label: 'Duración (min)' },
    {
      key: 'status',
      label: 'Estado',
      render: (i) => <Badge bg={i.status !== false ? 'success' : 'secondary'}>{i.status !== false ? 'Activo' : 'Inactivo'}</Badge>,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Gestión de Deportes"
        subtitle="Administra los deportes disponibles en el club."
        actionLabel="Nuevo deporte"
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
        title={form.id ? 'Editar Deporte' : 'Nuevo Deporte'}
        onSubmit={handleSubmit}
        saving={saving}
        error={error}
      >
        <Row className="g-3">
          <Col md={12}>
            <Form.Group>
              <Form.Label>Nombre</Form.Label>
              <Form.Control value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            </Form.Group>
          </Col>
          <Col md={12}>
            <Form.Group>
              <Form.Label>Objetivo</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                value={form.objective}
                onChange={(e) => setForm((f) => ({ ...f, objective: e.target.value }))}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label>Duración (minutos)</Form.Label>
              <Form.Control
                type="number"
                min="0"
                value={form.duration}
                onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
              />
            </Form.Group>
          </Col>
          <Col md={6} className="d-flex align-items-end">
            <Form.Check
              type="switch"
              id="sport-status"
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
