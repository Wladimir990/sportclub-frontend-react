// src/components/PageLoader.jsx
import { Spinner } from 'react-bootstrap';

export default function PageLoader({ texto = 'Cargando...' }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 text-secondary">
      <Spinner animation="border" role="status" style={{ color: 'var(--brand-purple)' }} />
      <span className="mt-3">{texto}</span>
    </div>
  );
}
