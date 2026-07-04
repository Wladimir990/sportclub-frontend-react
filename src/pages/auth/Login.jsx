// src/pages/auth/Login.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { ROUTE_BY_ROLE } from '../../utils/roles';
import { toastExito } from '../../utils/alerts';

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  function validar() {
    if (!email || !password) return 'Debes completar todos los campos.';
    if (!REGEX_EMAIL.test(email)) return 'El formato del correo no es válido.';
    if (password.length < 6) return 'La contraseña debe tener al menos 6 caracteres.';
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const msg = validar();
    if (msg) {
      setError(msg);
      return;
    }

    setCargando(true);
    try {
      const user = await login(email, password);
      toastExito(`Bienvenido, ${user.full_name}!`);
      navigate(ROUTE_BY_ROLE[user.role] || '/login', { replace: true });
    } catch (err) {
      setError(err.message || 'Correo o contraseña incorrectos.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="auth-page">
      <Card className="auth-card p-4">
        <Card.Body>
          <div className="text-center mb-4">
            <div className="brand-title">SportClub</div>
            <p className="text-secondary mb-0">Ingresa a tu cuenta</p>
          </div>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit} noValidate>
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Correo electrónico</Form.Label>
              <Form.Control
                type="email"
                placeholder="usuario@demo.cl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="password">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </Form.Group>

            <Button type="submit" className="btn-brand w-100" disabled={cargando}>
              {cargando ? 'Ingresando...' : 'Ingresar al sistema'}
            </Button>
          </Form>

          <div className="text-center mt-3">
            <span className="text-secondary">¿No tienes cuenta? </span>
            <Link to="/registro">Regístrate</Link>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}
