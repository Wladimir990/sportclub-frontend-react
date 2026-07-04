// src/layouts/DashboardLayout.jsx
// Layout compartido por TODAS las páginas protegidas: navbar superior,
// sidebar lateral cuyos links cambian según el rol, y <Outlet /> con
// el contenido de cada página. Equivalente en React a js/dashboard.js
// del proyecto Ev2 (protección de rutas, logout, nombre real del usuario).
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Navbar, Container, Nav, Dropdown } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { MENU_BY_ROLE } from '../utils/menuConfig';
import RoleBadge from '../components/RoleBadge';
import { confirmarAccion } from '../utils/alerts';

export default function DashboardLayout() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const items = MENU_BY_ROLE[usuario.role] || [];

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
          <Navbar.Brand>SportClub</Navbar.Brand>
          <div className="d-flex align-items-center gap-3 ms-auto">
            <RoleBadge role={usuario.role} />
            <Dropdown align="end">
              <Dropdown.Toggle
                variant="outline-light"
                size="sm"
                id="dropdown-usuario"
                className="d-flex align-items-center gap-2"
              >
                {usuario.full_name}
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={() => navigate('/perfil')}>Mi Perfil</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handleLogout} className="text-danger">
                  Cerrar sesión
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </Container>
      </Navbar>

      <div className="app-body">
        <aside className="app-sidebar">
          <Nav className="flex-column">
            {items.map((item) => (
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
        </aside>

        <main className="app-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
