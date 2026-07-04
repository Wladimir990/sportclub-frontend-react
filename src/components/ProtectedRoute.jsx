// src/components/ProtectedRoute.jsx
// Protege rutas: exige sesión activa y, opcionalmente, un rol específico.
// Si el usuario no tiene el rol requerido, se le redirige a SU dashboard real
// en vez de dejarlo entrar (mismo criterio usado en el proyecto Ev2).
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTE_BY_ROLE } from '../utils/roles';
import PageLoader from './PageLoader';

export default function ProtectedRoute({ allowedRoles }) {
  const { usuario, isAuthenticated, loading } = useAuth();

  if (loading) return <PageLoader />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(usuario.role)) {
    const destino = ROUTE_BY_ROLE[usuario.role] || '/login';
    return <Navigate to={destino} replace />;
  }

  return <Outlet />;
}
