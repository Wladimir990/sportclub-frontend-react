// src/components/CrudModal.jsx
// Modal genérico reutilizado por todas las páginas CRUD (Usuarios, Deportes,
// Salas, Asignaciones, Horarios). Cada página solo entrega el título y los
// campos del formulario como children; este componente maneja la estructura,
// el botón guardar/cancelar y el estado de carga.
import { Modal, Button, Alert } from 'react-bootstrap';

export default function CrudModal({
  show,
  onHide,
  title,
  onSubmit,
  saving = false,
  error = '',
  children,
  submitLabel = 'Guardar',
}) {
  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>{title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          {children}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onHide} type="button" disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" className="btn-brand" disabled={saving}>
            {saving ? 'Guardando...' : submitLabel}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

// Pequeño wrapper para poder usar <Form onSubmit> envolviendo el body+footer del modal.
function Form({ onSubmit, children }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(e);
      }}
    >
      {children}
    </form>
  );
}
