// src/utils/alerts.js
// Helpers centralizados de SweetAlert2 para que todas las páginas
// muestren mensajes de éxito/error/confirmación de forma consistente.
import Swal from 'sweetalert2';

export const toastExito = (texto) =>
  Swal.fire({
    icon: 'success',
    title: texto,
    toast: true,
    position: 'top-end',
    timer: 2500,
    showConfirmButton: false,
  });

export const toastError = (texto) =>
  Swal.fire({
    icon: 'error',
    title: texto,
    toast: true,
    position: 'top-end',
    timer: 3500,
    showConfirmButton: false,
  });

export const confirmarEliminar = (nombre = 'este registro') =>
  Swal.fire({
    icon: 'warning',
    title: `¿Eliminar ${nombre}?`,
    text: 'Esta acción no se puede deshacer.',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#ef4444',
  }).then((r) => r.isConfirmed);

export const confirmarAccion = (titulo, texto) =>
  Swal.fire({
    icon: 'question',
    title: titulo,
    text: texto,
    showCancelButton: true,
    confirmButtonText: 'Confirmar',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#2E1A47',
  }).then((r) => r.isConfirmed);
