// src/components/RoleBadge.jsx
import { Badge } from 'react-bootstrap';
import { ROLE_LABEL, ROLE_VARIANT } from '../utils/roles';

export default function RoleBadge({ role }) {
  return (
    <Badge bg={ROLE_VARIANT[role] || 'secondary'} pill>
      {ROLE_LABEL[role] || role}
    </Badge>
  );
}
