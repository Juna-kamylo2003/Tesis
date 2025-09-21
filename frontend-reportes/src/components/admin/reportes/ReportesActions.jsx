import React, { useState } from 'react';
import '../../styles/common/buttons.css';
import '../../styles/reportes/reportesActions.css';

const ReportesActions = ({ 
  reporte, 
  onVerDetalles, 
  onCambiarEstado, 
  onEliminar,
  onEditar,
  compact = false 
}) => {
  
  const [procesando, setProcesando] = useState(false);

  // ✅ MANEJAR CAMBIO DE ESTADO CON LOADING
  const handleCambiarEstado = async (nuevoEstado) => {
    if (procesando) return;
    
    setProcesando(true);
    try {
      await onCambiarEstado(reporte.id, nuevoEstado);
    } catch (error) {
      console.error('Error al cambiar estado:', error);
    } finally {
      setProcesando(false);
    }
  };

  // ✅ MANEJAR ELIMINACIÓN CON CONFIRMACIÓN
  const handleEliminar = () => {
    const descripcion = reporte.descripcion || 'Sin descripción';
    
    const confirmacion = window.confirm(
      `¿Estás seguro de eliminar el reporte #${reporte.id}?\n\n` +
      `"${descripcion.substring(0, 100)}${descripcion.length > 100 ? '...' : ''}"\n\n` +
      'Esta acción no se puede deshacer.'
    );
    
    if (confirmacion) {
      onEliminar(reporte.id, descripcion);
    }
  };

  // ✅ ACCIONES SEGÚN ESTADO
  const accionesDisponibles = {
    pendiente: [
      { accion: 'ver', icono: '👁️', titulo: 'Ver detalles', color: 'primary' },
      { accion: 'proceso', icono: '🔄', titulo: 'Poner en proceso', color: 'info' },
      { accion: 'resolver', icono: '✅', titulo: 'Marcar resuelto', color: 'success' },
      { accion: 'rechazar', icono: '❌', titulo: 'Rechazar', color: 'warning' },
      { accion: 'editar', icono: '✏️', titulo: 'Editar', color: 'secondary' },
      { accion: 'eliminar', icono: '🗑️', titulo: 'Eliminar', color: 'danger' }
    ],
    en_proceso: [
      { accion: 'ver', icono: '👁️', titulo: 'Ver detalles', color: 'primary' },
      { accion: 'resolver', icono: '✅', titulo: 'Marcar resuelto', color: 'success' },
      { accion: 'pendiente', icono: '⏳', titulo: 'Volver a pendiente', color: 'warning' },
      { accion: 'rechazar', icono: '❌', titulo: 'Rechazar', color: 'warning' },
      { accion: 'editar', icono: '✏️', titulo: 'Editar', color: 'secondary' },
      { accion: 'eliminar', icono: '🗑️', titulo: 'Eliminar', color: 'danger' }
    ],
    resuelto: [
      { accion: 'ver', icono: '👁️', titulo: 'Ver detalles', color: 'primary' },
      { accion: 'reabrir', icono: '🔄', titulo: 'Reabrir', color: 'info' },
      { accion: 'eliminar', icono: '🗑️', titulo: 'Eliminar', color: 'danger' }
    ],
    rechazado: [
      { accion: 'ver', icono: '👁️', titulo: 'Ver detalles', color: 'primary' },
      { accion: 'reabrir', icono: '🔄', titulo: 'Reabrir', color: 'info' },
      { accion: 'eliminar', icono: '🗑️', titulo: 'Eliminar', color: 'danger' }
    ]
  };

  // ✅ EJECUTAR ACCIÓN
  const ejecutarAccion = (accion) => {
    switch (accion) {
      case 'ver':
        onVerDetalles(reporte);
        break;
      case 'proceso':
        handleCambiarEstado('en_proceso');
        break;
      case 'resolver':
        handleCambiarEstado('resuelto');
        break;
      case 'pendiente':
        handleCambiarEstado('pendiente');
        break;
      case 'rechazar':
        handleCambiarEstado('rechazado');
        break;
      case 'reabrir':
        handleCambiarEstado('pendiente');
        break;
      case 'editar':
        if (onEditar) onEditar(reporte);
        break;
      case 'eliminar':
        handleEliminar();
        break;
      default:
        console.warn('Acción no reconocida:', accion);
    }
  };

  const acciones = accionesDisponibles[reporte.estado] || accionesDisponibles.pendiente;

  // ✅ VERSIÓN COMPACTA (para tabla)
  if (compact) {
    return (
      <div className="acciones-buttons">
        <button
          onClick={() => ejecutarAccion('ver')}
          className="btn-accion btn-ver"
          title="Ver detalles"
          disabled={procesando}
        >
          👁️
        </button>

        {reporte.estado === 'pendiente' && (
          <button
            onClick={() => ejecutarAccion('proceso')}
            className="btn-accion btn-proceso"
            title="Poner en proceso"
            disabled={procesando}
          >
            {procesando ? '⏳' : '🔄'}
          </button>
        )}

        {(reporte.estado === 'pendiente' || reporte.estado === 'en_proceso') && (
          <button
            onClick={() => ejecutarAccion('resolver')}
            className="btn-accion btn-resuelto"
            title="Marcar resuelto"
            disabled={procesando}
          >
            {procesando ? '⏳' : '✅'}
          </button>
        )}

        {reporte.estado === 'resuelto' && (
          <button
            onClick={() => ejecutarAccion('reabrir')}
            className="btn-accion btn-proceso"
            title="Reabrir reporte"
            disabled={procesando}
          >
            {procesando ? '⏳' : '🔄'}
          </button>
        )}

        <button
          onClick={() => ejecutarAccion('eliminar')}
          className="btn-accion btn-eliminar"
          title="Eliminar"
          disabled={procesando}
        >
          🗑️
        </button>
      </div>
    );
  }

  // ✅ VERSIÓN COMPLETA (para modal o vista detallada)
  return (
    <div className="reportes-actions-container">
      <div className="actions-header">
        <h6>⚡ Acciones Disponibles</h6>
        <span className="actions-count">
          {acciones.length} acción{acciones.length !== 1 ? 'es' : ''}
        </span>
      </div>

      <div className="actions-grid">
        {acciones.map((acc, index) => (
          <button
            key={`action-${index}`}
            onClick={() => ejecutarAccion(acc.accion)}
            className={`btn-base btn-${acc.color} action-button`}
            disabled={procesando}
            title={acc.titulo}
          >
            <span className="action-icon">
              {procesando && ['proceso', 'resolver', 'rechazar', 'reabrir'].includes(acc.accion) ? '⏳' : acc.icono}
            </span>
            <span className="action-text">{acc.titulo}</span>
          </button>
        ))}
      </div>

      <div className="actions-footer">
        <small>
          Estado actual: <strong>{reporte.estado.replace('_', ' ').toUpperCase()}</strong>
        </small>
      </div>
    </div>
  );
};

export default ReportesActions;