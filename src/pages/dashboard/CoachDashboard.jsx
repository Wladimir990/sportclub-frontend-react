// src/pages/dashboard/CoachDashboard.jsx
import { useEffect, useState } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { coachService } from '../../api/coachService';
import PageLoader from '../../components/PageLoader';
import { toastError } from '../../utils/alerts';

const DATA_VACIO = { clases: 0, horarios: 0, salas: 0 };

export default function CoachDashboard() {
  const { usuario } = useAuth();
  const [data, setData] = useState(DATA_VACIO);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function cargar() {
      try {
        const [clases, horarios, salas] = await Promise.all([
          coachService.myClasses().catch(() => ({ data: [] })),
          coachService.mySchedules().catch(() => ({ data: [] })),
          coachService.myRooms().catch(() => ({ data: [] })),
        ]);
        setData({
          clases: (clases.data || clases || []).length,
          horarios: (horarios.data || horarios || []).length,
          salas: (salas.data || salas || []).length,
        });
      } catch (err) {
        toastError(err.message || 'No se pudo cargar tu panel de coach.');
      } finally {
        setLoading(false);
      }
    }
    cargar();
  }, []);

  if (loading) return <PageLoader />;

  const tarjetas = [
    { label: 'Mis clases asignadas', valor: data.clases },
    { label: 'Bloques de horario', valor: data.horarios },
    { label: 'Salas donde trabajo', valor: data.salas },
  ];

  return (
    <div>
      <h3 className="text-brand-purple mb-1">Panel del Coach</h3>
      <p className="text-secondary">
        Bienvenido, {usuario.full_name}. Aquí puedes revisar tus clases y horarios asignados.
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
