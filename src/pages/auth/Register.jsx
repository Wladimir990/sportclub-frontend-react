// src/pages/auth/Register.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import { authService } from '../../api/authService';
import { toastExito } from '../../utils/alerts';

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_PASS = /(?=.*[a-zA-Z])(?=.*\d)/;

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    password: '',
    confirm: '',
    birth_date: '',
  });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [cargando, setCargando] = useState(false);

  function set(campo, valor) {
    setForm((f) => ({ ...f, [campo]: valor }));
    setErrores((er) => ({ ...er, [campo]: undefined }));
  }

  function validar() {
    const er = {};
    if (!form.full_name.trim()) er.full_name = 'El nombre es obligatorio.';
    if (!form.email) er.email = 'El correo es obligatorio.';
    else if (!REGEX_EMAIL.test(form.email)) er.email = 'Formato de correo inválido.';

    if (!form.password) er.password = 'La contraseña es obligatoria.';
    else if (form.password.length < 8) er.password = 'Mínimo 8 caracteres.';
    else if (!REGEX_PASS.test(form.password)) er.password = 'Debe tener letras y números.';

    if (form.password !== form.confirm) er.confirm = 'Las contraseñas no coinciden.';

    setErrores(er);
    return Object.keys(er).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorGeneral('');
    if (!validar()) return;

    const payload = {
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      password: form.password,
      role: 'user',
      must_change_password: false,
      birth_date: form.birth_date || null,
      metadata: { sports: [] },
    };

    setCargando(true);
    try {
      await authService.register(payload);
      toastExito('Cuenta creada correctamente. Ahora puedes iniciar sesión.');
      navigate('/login', { replace: true });
    } catch (err) {
      setErrorGeneral(err.message || 'No se pudo crear la cuenta. Prueba con otro correo.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="auth-page">
      <Card className="auth-card p-4">
        <Card.Body>
          <div className="text-center mb-4">
            <div className="brand-title">Crear cuenta</div>
            <p className="text-secondary mb-0">Únete a SportClub</p>
          </div>

          {errorGeneral && <Alert variant="danger">{errorGeneral}</Alert>}

          <Form onSubmit={handleSubmit} noValidate>
            <Form.Group className="mb-3">
              <Form.Label>Nombre completo</Form.Label>
              <Form.Control
                value={form.full_name}
                onChange={(e) => set('full_name', e.target.value)}
                isInvalid={!!errores.full_name}
              />
              <Form.Control.Feedback type="invalid">{errores.full_name}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Correo electrónico</Form.Label>
              <Form.Control
                type="email"
                value={form.email}
                onChange={(e) => set('email', e.target.value)}
                isInvalid={!!errores.email}
              />
              <Form.Control.Feedback type="invalid">{errores.email}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Fecha de nacimiento (opcional)</Form.Label>
              <Form.Control
                type="date"
                value={form.birth_date}
                onChange={(e) => set('birth_date', e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                type="password"
                value={form.password}
                onChange={(e) => set('password', e.target.value)}
                isInvalid={!!errores.password}
              />
              <Form.Text muted>Mínimo 8 caracteres, con letras y números.</Form.Text>
              <Form.Control.Feedback type="invalid">{errores.password}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Confirmar contraseña</Form.Label>
              <Form.Control
                type="password"
                value={form.confirm}
                onChange={(e) => set('confirm', e.target.value)}
                isInvalid={!!errores.confirm}
              />
              <Form.Control.Feedback type="invalid">{errores.confirm}</Form.Control.Feedback>
            </Form.Group>

            <Button type="submit" className="btn-brand w-100" disabled={cargando}>
              {cargando ? 'Creando cuenta...' : 'Crear cuenta'}
            </Button>
          </Form>

          <div className="text-center mt-3">
            <span className="text-secondary">¿Ya tienes cuenta? </span>
            <Link to="/login">Inicia sesión</Link>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}
