// src/pages/profile/ProfilePage.jsx
// Flujo #10 (todos los roles) - Mi Perfil: ver/editar datos y cambiar contraseña.
// Email y rol NO son editables por el propio usuario.
import { useState } from 'react';
import { Card, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../api/authService';
import RoleBadge from '../../components/RoleBadge';
import { formatFecha } from '../../utils/roles';
import { toastExito, toastError } from '../../utils/alerts';

export default function ProfilePage() {
  const { usuario, refrescarPerfil } = useAuth();

  const [nombre, setNombre] = useState(usuario.full_name || '');
  const [fecha, setFecha] = useState(usuario.birth_date ? usuario.birth_date.slice(0, 10) : '');
  const [guardandoPerfil, setGuardandoPerfil] = useState(false);
  const [errorPerfil, setErrorPerfil] = useState('');

  const [actual, setActual] = useState('');
  const [nueva, setNueva] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [guardandoPass, setGuardandoPass] = useState(false);
  const [errorPass, setErrorPass] = useState('');

  async function handleGuardarPerfil(e) {
    e.preventDefault();
    setErrorPerfil('');
    if (!nombre.trim()) {
      setErrorPerfil('El nombre es obligatorio.');
      return;
    }
    setGuardandoPerfil(true);
    try {
      await authService.updateMe({ full_name: nombre.trim(), birth_date: fecha || null });
      await refrescarPerfil();
      toastExito('Perfil actualizado correctamente.');
    } catch (err) {
      setErrorPerfil(err.message || 'No se pudo actualizar el perfil.');
    } finally {
      setGuardandoPerfil(false);
    }
  }

  async function handleCambiarPassword(e) {
    e.preventDefault();
    setErrorPass('');
    if (!actual || !nueva) {
      setErrorPass('Debes completar la contraseña actual y la nueva.');
      return;
    }
    if (nueva.length < 8 || !/(?=.*[a-zA-Z])(?=.*\d)/.test(nueva)) {
      setErrorPass('La nueva contraseña debe tener 8+ caracteres, con letras y números.');
      return;
    }
    if (nueva !== confirmar) {
      setErrorPass('Las contraseñas no coinciden.');
      return;
    }
    setGuardandoPass(true);
    try {
      await authService.changePassword(actual, nueva);
      toastExito('Contraseña actualizada correctamente.');
      setActual('');
      setNueva('');
      setConfirmar('');
    } catch (err) {
      setErrorPass(err.message || 'No se pudo cambiar la contraseña.');
    } finally {
      setGuardandoPass(false);
    }
  }

  return (
    <div>
      <h3 className="text-brand-purple mb-4">Mi Perfil</h3>

      <Row className="g-4">
        <Col lg={5}>
          <Card className="shadow-sm border-0 p-4 text-center">
            <div
              className="mx-auto mb-3 d-flex align-items-center justify-content-center"
              style={{
                width: 84,
                height: 84,
                borderRadius: '50%',
                background: 'var(--brand-purple)',
                color: '#fff',
                fontSize: '2rem',
                fontWeight: 700,
              }}
            >
              {usuario.full_name?.charAt(0).toUpperCase()}
            </div>
            <h5 className="mb-1">{usuario.full_name}</h5>
            <p className="text-secondary mb-2">{usuario.email}</p>
            <div className="mb-3">
              <RoleBadge role={usuario.role} />
            </div>
            <dl className="row text-start mb-0">
              <dt className="col-6 text-secondary">Fecha nacimiento</dt>
              <dd className="col-6">{formatFecha(usuario.birth_date)}</dd>
              <dt className="col-6 text-secondary">Miembro desde</dt>
              <dd className="col-6">{formatFecha(usuario.createdAt || usuario.created_at)}</dd>
            </dl>
          </Card>
        </Col>

        <Col lg={7}>
          <Card className="shadow-sm border-0 p-4 mb-4">
            <h5 className="mb-3">Editar datos personales</h5>
            {errorPerfil && <Alert variant="danger">{errorPerfil}</Alert>}
            <Form onSubmit={handleGuardarPerfil}>
              <Row className="g-3">
                <Col md={12}>
                  <Form.Group>
                    <Form.Label>Nombre completo</Form.Label>
                    <Form.Control value={nombre} onChange={(e) => setNombre(e.target.value)} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Correo</Form.Label>
                    <Form.Control value={usuario.email} disabled style={{ opacity: 0.6 }} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Fecha de nacimiento</Form.Label>
                    <Form.Control type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
                  </Form.Group>
                </Col>
              </Row>
              <Button type="submit" className="btn-brand mt-3" disabled={guardandoPerfil}>
                {guardandoPerfil ? 'Guardando...' : 'Guardar cambios'}
              </Button>
            </Form>
          </Card>

          <Card className="shadow-sm border-0 p-4">
            <h5 className="mb-3">Cambiar contraseña</h5>
            {errorPass && <Alert variant="danger">{errorPass}</Alert>}
            <Form onSubmit={handleCambiarPassword}>
              <Row className="g-3">
                <Col md={12}>
                  <Form.Group>
                    <Form.Label>Contraseña actual</Form.Label>
                    <Form.Control type="password" value={actual} onChange={(e) => setActual(e.target.value)} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Nueva contraseña</Form.Label>
                    <Form.Control type="password" value={nueva} onChange={(e) => setNueva(e.target.value)} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Confirmar nueva contraseña</Form.Label>
                    <Form.Control type="password" value={confirmar} onChange={(e) => setConfirmar(e.target.value)} />
                  </Form.Group>
                </Col>
              </Row>
              <Button type="submit" className="btn-brand mt-3" disabled={guardandoPass}>
                {guardandoPass ? 'Actualizando...' : 'Cambiar contraseña'}
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
