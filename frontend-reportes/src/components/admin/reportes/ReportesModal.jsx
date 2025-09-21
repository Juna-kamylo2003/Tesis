import React, { useEffect } from 'react';
import '../../styles/reportes/reportesModal.css';
import '../../styles/common/buttons.css';

const ReportesModal = ({ 
  reporte, 
  visible, 
  onClose, 
  onCambiarEstado
}) => {
  
  // ✅ SOLO MANEJAR ESC - SIN COMPLICACIONES DE SCROLL
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.keyCode === 27) {
        onClose();
      }
    };
    
    if (visible) {
      document.addEventListener('keydown', handleEsc);
    }
    
    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [visible, onClose]);

  if (!visible || !reporte) return null;

  // ✅ FORMATEAR FECHA SIMPLE
  const formatearFecha = (fecha) => {
    const date = new Date(fecha);
    return date.toLocaleDateString('es-ES') + ' ' + date.toLocaleTimeString('es-ES');
  };

  return (
    <div 
      className="reportes-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        className="reportes-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* ✅ HEADER */}
        <div className="modal-header">
          <h5 className="modal-title">
            📋 Reporte #{reporte.id}
          </h5>
          <button 
            onClick={onClose} 
            className="modal-close"
            type="button"
          >
            ×
          </button>
        </div>

        {/* ✅ CUERPO */}
        <div className="modal-body">
          <div className="reporte-details-grid">
            
            {/* Usuario */}
            <div className="detail-section">
              <h6>👤 Usuario</h6>
              <div className="detail-item">
                <span className="detail-label">Nombre:</span>
                <span className="detail-value">
                  {reporte.usuario?.nombre || 'Usuario desconocido'}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">ID:</span>
                <span className="detail-value">
                  #{reporte.usuario?.id || 'N/A'}
                </span>
              </div>
            </div>

            {/* Estado */}
            <div className="detail-section">
              <h6>📊 Estado</h6>
              <div style={{
                padding: '10px',
                borderRadius: '8px',
                textAlign: 'center',
                fontWeight: 'bold',
                background: 
                  reporte.estado === 'pendiente' ? '#fff3cd' :
                  reporte.estado === 'en_proceso' ? '#d1ecf1' :
                  reporte.estado === 'resuelto' ? '#d4edda' : '#f8d7da',
                color:
                  reporte.estado === 'pendiente' ? '#856404' :
                  reporte.estado === 'en_proceso' ? '#0c5460' :
                  reporte.estado === 'resuelto' ? '#155724' : '#721c24'
              }}>
                {reporte.estado === 'pendiente' && '⏳ PENDIENTE'}
                {reporte.estado === 'en_proceso' && '🔄 EN PROCESO'}
                {reporte.estado === 'resuelto' && '✅ RESUELTO'}
                {reporte.estado === 'rechazado' && '❌ RECHAZADO'}
              </div>
            </div>

            {/* Tipo */}
            <div className="detail-section">
              <h6>🏷️ Tipo de Problema</h6>
              <div className="detail-value">
                {reporte.tipoProblema?.descripcion || 'Sin clasificar'}
              </div>
            </div>

            {/* Descripción */}
            <div className="detail-section">
              <h6>📝 Descripción</h6>
              <div className="descripcion-completa">
                {reporte.descripcion || 'Sin descripción'}
              </div>
            </div>

            {/* Ubicación */}
            <div className="detail-section ubicacion-info">
              <h6>📍 Ubicación</h6>
              <div className="detail-value">
                {reporte.ubicacion || 'Sin ubicación'}
              </div>
            </div>

            {/* Fecha */}
            <div className="detail-section">
              <h6>📅 Fecha del Reporte</h6>
              <div className="detail-value">
                {formatearFecha(reporte.fecha_reporte)}
              </div>
            </div>

            {/* Foto */}
            {reporte.foto && (
              <div className="detail-section">
                <h6>📷 Evidencia</h6>
                <div className="foto-modal-container">
                  <img 
                    src={`http://localhost:3000/${reporte.foto}`}
                    alt="Evidencia"
                    className="foto-modal"
                    onClick={() => window.open(`http://localhost:3000/${reporte.foto}`, '_blank')}
                  />
                </div>
              </div>
            )}

          </div>
        </div>

        {/* ✅ FOOTER CON ACCIONES */}
        <div className="modal-footer">
          <button 
            onClick={onClose} 
            className="btn-modal-close"
            type="button"
          >
            Cerrar
          </button>
          
          {reporte.estado === 'pendiente' && (
            <button
              onClick={() => onCambiarEstado(reporte.id, 'en_proceso')}
              className="btn-modal-action"
              type="button"
              style={{ background: '#17a2b8' }}
            >
              🔄 En Proceso
            </button>
          )}
          
          {(reporte.estado === 'pendiente' || reporte.estado === 'en_proceso') && (
            <button
              onClick={() => {
                onCambiarEstado(reporte.id, 'resuelto');
                onClose();
              }}
              className="btn-modal-action"
              type="button"
              style={{ background: '#28a745' }}
            >
              ✅ Resolver
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportesModal;