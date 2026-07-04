// src/pages/admin/UsersPage.jsx
// Gestión de Usuarios (base obligatoria del proyecto) - CRUD completo, solo Admin.
import { useEffect, useState, useCallback } from 'react';
import { Form, Row, Col } from 'react-bootstrap';
import { usersService } from '../../api/usersService';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import CrudModal from '../../components/CrudModal';
import RoleBadge from '../../components/RoleBadge';
import { formatFecha } from '../../utils/roles';
import { toastExito, toastError, confirmarEliminar } from '../../utils/alerts';

const VACIO = { id: null, full_name: '', email: '', role: 'user', password: '', confirm: '' };

export default function UsersPage() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState(VACIO);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const cargar = useCallback(async () => {
    setLoading(true);
    try {
      const data = await usersService.getAll();
      setUsuarios(data.data || data || []);
    } catch (err) {
      toastError(err.message || 'No se pudo cargar la lista de usuarios.');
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

  function abrirEditar(u) {
    setForm({ id: u.id, full_name: u.full_name, email: u.email, role: u.role, password: '', confirm: '' });
    setError('');
    setShow(true);
  }

  async function handleSubmit() {
    setError('');
    if (!form.full_name.trim() || !form.email.trim()) {
      setError('Nombre y correo son obligatorios.');
      return;
    }
    if (form.password && form.password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    const payload = {
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      role: form.role,
      must_change_password: false,
    };
    if (form.password) payload.password = form.password;

    setSaving(true);
    try {
      if (form.id) {
        await usersService.update(form.id, payload);
        toastExito('Usuario actualizado correctamente.');
      } else {
        if (!form.password) {
          setError('La contraseña es obligatoria al crear un usuario.');
          setSaving(false);
          return;
        }
        await usersService.create(payload);
        toastExito('Usuario creado correctamente.');
      }
      setShow(false);
      cargar();
    } catch (err) {
      setError(err.message || 'Error al guardar el usuario.');
    } finally {
      setSaving(false);
    }
  }

  async function handleEliminar(u) {
    const ok = await confirmarEliminar(`al usuario "${u.full_name}"`);
    if (!ok) return;
    try {
      await usersService.remove(u.id);
      toastExito('Usuario eliminado.');
      cargar();
    } catch (err) {
      toastError(err.message || 'No se pudo eliminar el usuario.');
    }
  }

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'full_name', label: 'Nombre' },
    { key: 'email', label: 'Correo', render: (u) => u.email?.toLowerCase() },
    { key: 'role', label: 'Rol', render: (u) => <RoleBadge role={u.role} /> },
    { key: 'createdAt', label: 'Registro', render: (u) => formatFecha(u.createdAt || u.created_at) },
  ];

  return (
    <div>
      <PageHeader
        title="👥 Gestión de Usuarios"
        subtitle="Administra los usuarios del sistema: crea, edita y elimina cuentas de socios, coaches y administradores."
        actionLabel="Nuevo Usuario"
        onAction={abrirCrear}
      />

      <DataTable
        columns={columns}
        rows={usuarios}
        loading={loading}
        actions={(u) => (
          <>
            <button className="btn btn-sm btn-warning me-2" onClick={() => abrirEditar(u)}>
              Editar
            </button>
            <button className="btn btn-sm btn-danger" onClick={() => handleEliminar(u)}>
              Eliminar
            </button>
          </>
        )}
      />

      <CrudModal
        show={show}
        onHide={() => setShow(false)}
        title={form.id ? 'Editar Usuario' : 'Nuevo Usuario'}
        onSubmit={handleSubmit}
        saving={saving}
        error={error}
      >
        <Row className="g-3">
          <Col md={12}>
            <Form.Group>
              <Form.Label>Nombre completo</Form.Label>
              <Form.Control
                value={form.full_name}
                onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))}
              />
            </Form.Group>
          </Col>
          <Col md={7}>
            <Form.Group>
              <Form.Label>Correo</Form.Label>
              <Form.Control
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              />
            </Form.Group>
          </Col>
          <Col md={5}>
            <Form.Group>
              <Form.Label>Rol</Form.Label>
              <Form.Select
                value={form.role}
                onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
              >
                <option value="user">Usuario</option>
                <option value="coach">Coach</option>
                <option value="admin">Administrador</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label>{form.id ? 'Nueva contraseña (opcional)' : 'Contraseña'}</Form.Label>
              <Form.Control
                type="password"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label>Confirmar contraseña</Form.Label>
              <Form.Control
                type="password"
                value={form.confirm}
                onChange={(e) => setForm((f) => ({ ...f, confirm: e.target.value }))}
              />
            </Form.Group>
          </Col>
        </Row>
      </CrudModal>
    </div>
  );
}
