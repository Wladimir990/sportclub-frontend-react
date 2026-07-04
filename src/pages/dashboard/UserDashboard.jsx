// src/pages/dashboard/UserDashboard.jsx
import { useEffect, useState } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { memberService } from '../../api/memberService';
import { reservationsService } from '../../api/reservationsService';
import PageLoader from '../../components/PageLoader';
import { toastError } from '../../utils/alerts';

const DATA_VACIO = { clasesDisponibles: 0, misReservas: 0, reservasActivas: 0 };

export default function UserDashboard() {
  const { usuario } = useAuth();
  const [data, setData] = useState(DATA_VACIO);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function cargar() {
      try {
        const [dash, misReservas] = await Promise.all([
          memberService.dashboard().catch(() => ({ data: {} })),
          reservationsService.myReservations().catch(() => ({ data: [] })),
        ]);
        const info = dash.data || dash || {};
        const reservas = misReservas.data || misReservas || [];
        setData({
          clasesDisponibles: info.available_classes ?? 0,
          misReservas: reservas.length,
          reservasActivas: reservas.filter((r) => r.status === 'active').length,
        });
      } catch (err) {
        toastError(err.message || 'No se pudo cargar tu panel.');
      } finally {
        setLoading(false);
      }
    }
    cargar();
  }, []);

  if (loading) return <PageLoader />;

  const tarjetas = [
    { label: 'Clases disponibles', valor: data.clasesDisponibles },
    { label: 'Mis reservas totales', valor: data.misReservas },
    { label: 'Reservas activas', valor: data.reservasActivas },
  ];

  return (
    <div>
      <h3 className="text-brand-purple mb-1">Mi Panel</h3>
      <p className="text-secondary">
        Bienvenido, {usuario.full_name}. Revisa las clases disponibles y gestiona tus reservas.
      </p>

      <Row className="g-3 mt-2">
        {tarjetas.map((t) => (
          <Col key={t.label} md={4}>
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
