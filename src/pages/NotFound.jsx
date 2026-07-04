// src/pages/NotFound.jsx
import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';

export default function NotFound() {
  return (
    <div className="auth-page text-center text-white">
      <div>
        <h1 style={{ fontSize: '5rem' }}>404</h1>
        <p className="mb-4">La página que buscas no existe.</p>
        <Button as={Link} to="/login" className="btn-brand">
          Volver al inicio
        </Button>
      </div>
    </div>
  );
}
