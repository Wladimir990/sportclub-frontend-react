// src/pages/dashboard/AdminDashboard.jsx
import { useEffect, useState } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { usersService } from '../../api/usersService';
import { sportsService } from '../../api/sportsService';
import { roomsService } from '../../api/roomsService';
import { reservationsService } from '../../api/reservationsService';
import PageLoader from '../../components/PageLoader';
import { toastError } from '../../utils/alerts';

export default function AdminDashboard() {
  const { usuario } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function cargar() {
      try {
        const [users, sports, rooms, reservas] = await Promise.all([
          usersService.getAll(),
          sportsService.getAll(),
          roomsService.getAll(),
          reservationsService.getAll().catch(() => ({ data: [] })),
        ]);
        const listaUsuarios = users.data || users || [];
        setStats({
          totalUsuarios: listaUsuarios.length,
          totalCoaches: listaUsuarios.filter((u) => u.role === 'coach').length,
          totalAdmins: listaUsuarios.filter((u) => u.role === 'admin').length,
          totalDeportes: (sports.data || sports || []).length,
          totalSalas: (rooms.data || rooms || []).length,
          totalReservas: (reservas.data || reservas || []).length,
        });
      } catch (err) {
        toastError(err.message || 'No se pudieron cargar las estadísticas.');
      } finally {
        setLoading(false);
      }
    }
    cargar();
  }, []);

  if (loading) return <PageLoader />;

  const tarjetas = [
    { label: 'USUARIOS TOTALES', valor: stats.totalUsuarios, sub: 'Socios y cuentas activas' },
    { label: 'CUERPO TÉCNICO (COACHES)', valor: stats.totalCoaches, sub: 'Profesionales registrados' },
    { label: 'ADMINISTRADORES', valor: stats.totalAdmins, sub: 'Accesos de TI y gestión' },
    { label: 'DEPORTES ACTIVOS', valor: stats.totalDeportes, sub: 'Disciplinas disponibles' },
    { label: 'SALAS DISPONIBLES', valor: stats.totalSalas, sub: 'Espacios habilitados' },
    { label: 'RESERVAS TOTALES', valor: stats.totalReservas, sub: 'Historial completo' },
  ];

  return (
    <div>
      <h3 className="text-brand-purple mb-1">👑 Panel de Control Administrativo</h3>
      <p className="text-secondary">Métricas globales y administración general de cuentas de SportClub.</p>

      <Row className="g-3 mt-2">
        {tarjetas.map((t) => (
          <Col key={t.label} md={4} lg={2}>
            <Card className="stat-card p-3 h-100">
              <div className="stat-label">{t.label}</div>
              <div className="stat-value">{t.valor}</div>
              <div className="stat-sub">{t.sub}</div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
