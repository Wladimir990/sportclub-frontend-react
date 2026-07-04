// src/components/PageHeader.jsx
import { Button } from 'react-bootstrap';

export default function PageHeader({ title, subtitle, actionLabel, onAction }) {
  return (
    <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
      <div>
        <h3 className="text-brand-purple mb-0">{title}</h3>
        {subtitle && <p className="text-secondary mb-0">{subtitle}</p>}
      </div>
      {actionLabel && (
        <Button className="btn-brand" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
