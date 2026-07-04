// src/App.jsx
// Enrutador principal de la SPA. Define rutas públicas (login/registro),
// rutas protegidas compartidas (perfil) y rutas protegidas por rol
// (admin/coach/usuario), todas dentro de DashboardLayout.
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import PageLoader from './components/PageLoader';
import DashboardLayout from './layouts/DashboardLayout';
import { ROUTE_BY_ROLE } from './utils/roles';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import NotFound from './pages/NotFound';

import AdminDashboard from './pages/dashboard/AdminDashboard';
import UsersPage from './pages/admin/UsersPage';
import SportsPage from './pages/admin/SportsPage';
import RoomsPage from './pages/admin/RoomsPage';
import AssignmentsPage from './pages/admin/AssignmentsPage';
import SchedulesPage from './pages/admin/SchedulesPage';

import CoachDashboard from './pages/dashboard/CoachDashboard';
import MyClassesPage from './pages/coach/MyClassesPage';
import MySchedulePage from './pages/coach/MySchedulePage';

import UserDashboard from './pages/dashboard/UserDashboard';
import AvailableClassesPage from './pages/user/AvailableClassesPage';
import MyReservationsPage from './pages/user/MyReservationsPage';

import ProfilePage from './pages/profile/ProfilePage';

// Redirige "/" al dashboard correspondiente al rol, o al login si no hay sesión.
function RaizInicial() {
  const { usuario, isAuthenticated, loading } = useAuth();
  if (loading) return <PageLoader />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Navigate to={ROUTE_BY_ROLE[usuario.role] || '/login'} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Rutas públicas */}
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />

          {/* Rutas protegidas: cualquier rol autenticado */}
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/perfil" element={<ProfilePage />} />
            </Route>
          </Route>

          {/* Rutas exclusivas Admin */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route element={<DashboardLayout />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/usuarios" element={<UsersPage />} />
              <Route path="/admin/deportes" element={<SportsPage />} />
              <Route path="/admin/salas" element={<RoomsPage />} />
              <Route path="/admin/asignaciones" element={<AssignmentsPage />} />
              <Route path="/admin/horarios" element={<SchedulesPage />} />
            </Route>
          </Route>

          {/* Rutas exclusivas Coach */}
          <Route element={<ProtectedRoute allowedRoles={['coach']} />}>
            <Route element={<DashboardLayout />}>
              <Route path="/coach" element={<CoachDashboard />} />
              <Route path="/coach/mis-clases" element={<MyClassesPage />} />
              <Route path="/coach/mi-horario" element={<MySchedulePage />} />
            </Route>
          </Route>

          {/* Rutas exclusivas Usuario */}
          <Route element={<ProtectedRoute allowedRoles={['user']} />}>
            <Route element={<DashboardLayout />}>
              <Route path="/usuario" element={<UserDashboard />} />
              <Route path="/usuario/clases" element={<AvailableClassesPage />} />
              <Route path="/usuario/mis-reservas" element={<MyReservationsPage />} />
            </Route>
          </Route>

          <Route path="/" element={<RaizInicial />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
