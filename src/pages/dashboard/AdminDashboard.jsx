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
    { label: 'Usuarios totales', valor: stats.totalUsuarios },
    { label: 'Coaches', valor: stats.totalCoaches },
    { label: 'Administradores', valor: stats.totalAdmins },
    { label: 'Deportes', valor: stats.totalDeportes },
    { label: 'Salas', valor: stats.totalSalas },
    { label: 'Reservas totales', valor: stats.totalReservas },
  ];

  return (
    <div>
      <h3 className="text-brand-purple mb-1">Panel de Administración</h3>
      <p className="text-secondary">Bienvenido, {usuario.full_name}. Aquí tienes un resumen general del club.</p>

      <Row className="g-3 mt-2">
        {tarjetas.map((t) => (
          <Col key={t.label} md={4} lg={2}>
            <Card className="stat-card p-3 h-100">
              <div className="stat-value">{t.valor}</div>
              <div>{t.label}</div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
