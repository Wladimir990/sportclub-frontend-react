// src/components/DataTable.jsx
// Tabla genérica reutilizada por todas las páginas CRUD.
// columns: [{ key, label, render?(row) }]
// actions?(row): nodo React con los botones de esa fila (editar/eliminar/etc.)
import { Table } from 'react-bootstrap';

export default function DataTable({ columns, rows, actions, loading, emptyText = 'Sin registros.' }) {
  return (
    <div className="table-responsive">
      <Table hover className="align-middle bg-white shadow-sm rounded overflow-hidden">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            {actions && <th className="text-end">Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {loading && (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} className="text-center py-4">
                Cargando...
              </td>
            </tr>
          )}
          {!loading && rows.length === 0 && (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} className="text-center py-4 text-secondary">
                {emptyText}
              </td>
            </tr>
          )}
          {!loading &&
            rows.map((row) => (
              <tr key={row.id}>
                {columns.map((col) => (
                  <td key={col.key}>{col.render ? col.render(row) : row[col.key] ?? '—'}</td>
                ))}
                {actions && <td className="text-end">{actions(row)}</td>}
              </tr>
            ))}
        </tbody>
      </Table>
    </div>
  );
}
