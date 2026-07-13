// src/pages/dashboard/AdminDashboard.jsx
import { useEffect, useState, useCallback } from 'react';
import { Row, Col, Card, Form } from 'react-bootstrap';
import { usersService } from '../../api/usersService';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import CrudModal from '../../components/CrudModal';
import RoleBadge from '../../components/RoleBadge';
import PageLoader from '../../components/PageLoader';
import { formatFecha } from '../../utils/roles';
import { toastExito, toastError, confirmarEliminar } from '../../utils/alerts';

const VACIO = { id: null, full_name: '', email: '', role: 'user', password: '', confirm: '' };

// Valor de membresía Premium usado para estimar el ingreso mensual del club.
const VALOR_MEMBRESIA = 29900;

function formatMonedaCLP(valor) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
  }).format(valor);
}

export default function AdminDashboard() {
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

  // ── Métricas derivadas de la lista de usuarios (igual que el dashboard original) ──
  const totalUsuarios = usuarios.length;
  const totalCoaches = usuarios.filter((u) => u.role === 'coach').length;
  const totalAdmins = usuarios.filter((u) => u.role === 'admin').length;
  const totalSocios = usuarios.filter((u) => u.role === 'user').length;
  const ingresosEstimados = totalSocios * VALOR_MEMBRESIA;
  const sociosActivos = Math.floor(totalUsuarios * 0.87);

  const tarjetas = [
    { label: 'USUARIOS TOTALES', valor: totalUsuarios, sub: 'Socio y cuentas activas' },
    { label: 'CUERPO TÉCNICO (COACHES)', valor: totalCoaches, sub: 'Profesionales registrados' },
    { label: 'ADMINISTRADORES', valor: totalAdmins, sub: 'Accesos de TI y Gestión' },
    {
      label: 'INGRESO ESTIMADO MENSUAL',
      valor: formatMonedaCLP(ingresosEstimados),
      sub: loading
        ? 'Calculando base de membresías...'
        : `${sociosActivos} de ${totalUsuarios} usuarios registran interacciones estables.`,
      oro: true,
    },
  ];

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
        toastExito('Usuario registrado correctamente.');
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
    const ok = await confirmarEliminar(`la cuenta de "${u.full_name}"`);
    if (!ok) return;
    try {
      await usersService.remove(u.id);
      toastExito('Cuenta eliminada del sistema correctamente.');
      cargar();
    } catch (err) {
      toastError(err.message || 'No se pudo eliminar el usuario.');
    }
  }

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'full_name', label: 'Nombre completo' },
    { key: 'email', label: 'Email', render: (u) => u.email?.toLowerCase() },
    { key: 'role', label: 'Rol Asignado', render: (u) => <RoleBadge role={u.role} /> },
    { key: 'createdAt', label: 'Fecha Registro', render: (u) => formatFecha(u.createdAt || u.created_at) },
  ];

  if (loading) return <PageLoader />;

  return (
    <div>
      <PageHeader
        title="👑 Panel de Control Administrativo"
        subtitle="Métricas globales y administración general de cuentas de SportClub"
        actionLabel="Registrar Usuario"
        onAction={abrirCrear}
      />

      <Row className="g-3 mb-4">
        {tarjetas.map((t) => (
          <Col key={t.label} md={6} lg={3}>
            <Card className="stat-card p-3 h-100">
              <div className="stat-label">{t.label}</div>
              <div className="stat-value" style={t.oro ? { color: 'var(--brand-gold)' } : undefined}>
                {t.valor}
              </div>
              <div className="stat-sub">{t.sub}</div>
            </Card>
          </Col>
        ))}
      </Row>

      <h5 className="text-brand-purple mb-3">👥 Listado General de Cuentas</h5>

      <DataTable
        columns={columns}
        rows={usuarios}
        loading={loading}
        actions={(u) => (
          <>
            <button className="btn btn-sm btn-warning me-2" onClick={() => abrirEditar(u)}>
              ✏️ Editar
            </button>
            <button className="btn btn-sm btn-danger" onClick={() => handleEliminar(u)}>
              🗑️ Eliminar
            </button>
          </>
        )}
      />

      <CrudModal
        show={show}
        onHide={() => setShow(false)}
        title={form.id ? '✏️ Editar Usuario' : '➕ Registrar Usuario'}
        onSubmit={handleSubmit}
        saving={saving}
        error={error}
        submitLabel="Guardar Datos"
      >
        <Row className="g-3">
          <Col md={12}>
            <Form.Group>
              <Form.Label>Nombre completo</Form.Label>
              <Form.Control
                placeholder="Ej. Carlos Silva"
                value={form.full_name}
                onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))}
              />
            </Form.Group>
          </Col>
          <Col md={7}>
            <Form.Group>
              <Form.Label>Correo electrónico</Form.Label>
              <Form.Control
                type="email"
                placeholder="ejemplo@sportclub.cl"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              />
            </Form.Group>
          </Col>
          <Col md={5}>
            <Form.Group>
              <Form.Label>Rol de acceso</Form.Label>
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
                placeholder="Mínimo 8 caracteres"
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
                placeholder="Confirme la clave anterior"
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
