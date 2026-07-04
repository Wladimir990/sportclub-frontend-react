// src/layouts/DashboardLayout.jsx
// Layout compartido por TODAS las páginas protegidas: navbar superior,
// sidebar lateral agrupado (PRINCIPAL / CONFIGURACIÓN) cuyos links cambian
// según el rol, y <Outlet /> con el contenido de cada página. Equivalente
// en React a js/dashboard.js del proyecto base (protección de rutas,
// logout, nombre real del usuario), con el mismo lenguaje visual.
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { MENU_BY_ROLE } from '../utils/menuConfig';
import { confirmarAccion } from '../utils/alerts';
import logoSportclub from '../assets/logo-sportclub.png';

const ICONO_ROL = { admin: '👑', coach: '🏋️', user: '📱' };

export default function DashboardLayout() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const grupos = MENU_BY_ROLE[usuario.role] || [];

  async function handleLogout() {
    const ok = await confirmarAccion('Cerrar sesión', '¿Seguro que deseas salir del sistema?');
    if (!ok) return;
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="app-shell" data-role={usuario.role}>
      <Navbar expand="lg" variant="dark" className="app-navbar" sticky="top">
        <Container fluid>
          <Navbar.Brand className="d-flex align-items-center gap-2">
            <img src={logoSportclub} alt="SportClub" style={{ height: 32 }} />
          </Navbar.Brand>
          <div className="d-flex align-items-center gap-2 ms-auto">
            <span className="navbar-user-chip">
              {ICONO_ROL[usuario.role]} {usuario.full_name}
            </span>
            <button className="navbar-logout-btn" onClick={handleLogout}>
              → Cerrar sesión
            </button>
          </div>
        </Container>
      </Navbar>

      <div className="app-body">
        <aside className="app-sidebar">
          {grupos.map((grupo) => (
            <div key={grupo.titulo} className="sidebar-group">
              <div className="sidebar-group-title">{grupo.titulo}</div>
              <Nav className="flex-column">
                {grupo.items.map((item) => (
                  <Nav.Link
                    key={item.to}
                    as={NavLink}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                  >
                    {item.label}
                  </Nav.Link>
                ))}
              </Nav>
            </div>
          ))}
        </aside>

        <main className="app-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
