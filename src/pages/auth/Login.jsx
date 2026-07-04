// src/pages/auth/Login.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Form, Button, Alert } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { ROUTE_BY_ROLE } from '../../utils/roles';
import { toastExito, toastError } from '../../utils/alerts';
import logoSportclub from '../../assets/logo-sportclub.png';

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Credenciales de demostración entregadas por el backend del curso.
// Se muestran como accesos rápidos para que el docente pueda revisar
// cada rol sin tener que escribir credenciales manualmente.
const ACCESOS_DEMO = [
  { label: 'Dashboard Usuario', badge: 'Vista Azul', color: '#3b82f6', email: 'user1@demo.cl' },
  { label: 'Dashboard Coach', badge: 'Vista Verde', color: '#10b981', email: 'coach1@demo.cl' },
  { label: 'Dashboard Administrador', badge: 'Vista Roja', color: '#ef4444', email: 'admin1@demo.cl' },
];
const DEMO_PASSWORD = '12345678';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verPass, setVerPass] = useState(false);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  function validar() {
    if (!email || !password) return 'Debes completar todos los campos.';
    if (!REGEX_EMAIL.test(email)) return 'El formato del correo no es válido.';
    if (password.length < 6) return 'La contraseña debe tener al menos 6 caracteres.';
    return null;
  }

  async function hacerLogin(correo, clave) {
    setError('');
    setCargando(true);
    try {
      const user = await login(correo, clave);
      toastExito(`Bienvenido, ${user.full_name}!`);
      navigate(ROUTE_BY_ROLE[user.role] || '/login', { replace: true });
    } catch (err) {
      setError(err.message || 'Correo o contraseña incorrectos.');
      toastError('No se pudo iniciar sesión con este acceso rápido.');
    } finally {
      setCargando(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const msg = validar();
    if (msg) {
      setError(msg);
      return;
    }
    await hacerLogin(email, password);
  }

  return (
    <div className="auth-page">
      <div className="auth-card-dark">
        <Link to="/" className="auth-back-link">← Volver al inicio</Link>

        <div className="text-center mb-4">
          <img src={logoSportclub} alt="SportClub" className="auth-logo-img" />
          <h2 className="auth-welcome">¡Bienvenido de vuelta!</h2>
          <p className="auth-subtitle">Tu mejor versión comienza hoy</p>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit} noValidate>
          <Form.Group className="mb-3" controlId="email">
            <Form.Label className="auth-label">Correo electrónico</Form.Label>
            <Form.Control
              className="auth-input"
              type="email"
              placeholder="usuario@demo.cl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </Form.Group>

          <Form.Group className="mb-2" controlId="password">
            <Form.Label className="auth-label">Contraseña</Form.Label>
            <div className="position-relative">
              <Form.Control
                className="auth-input"
                type={verPass ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="auth-toggle-pass"
                onClick={() => setVerPass((v) => !v)}
                aria-label="Mostrar u ocultar contraseña"
              >
                👁
              </button>
            </div>
          </Form.Group>

          <div className="text-end mb-3">
            <Link to="#" className="auth-forgot-link">¿Olvidaste tu contraseña?</Link>
          </div>

          <Button type="submit" className="auth-submit-btn w-100" disabled={cargando}>
            {cargando ? 'Ingresando...' : 'INGRESAR AL SISTEMA →'}
          </Button>
        </Form>

        <div className="auth-divider"><span>o accede directamente como</span></div>

        <div className="auth-quick-access">
          <div className="auth-quick-title">⚙ ACCESOS DIRECTOS DE REVISIÓN DOCENTE</div>
          {ACCESOS_DEMO.map((acceso) => (
            <button
              key={acceso.email}
              type="button"
              className="auth-quick-btn"
              style={{ '--accent': acceso.color }}
              disabled={cargando}
              onClick={() => hacerLogin(acceso.email, DEMO_PASSWORD)}
            >
              <span style={{ color: acceso.color }}>{acceso.label}</span>
              <span className="auth-quick-badge" style={{ color: acceso.color }}>{acceso.badge}</span>
            </button>
          ))}
        </div>

        <div className="text-center mt-3">
          <span className="auth-subtitle">¿No tienes cuenta? </span>
          <Link to="/registro" className="auth-forgot-link">Regístrate gratis</Link>
        </div>
      </div>
    </div>
  );
}
