import React, { useMemo } from 'react';
import '../../styles/reportes/reportesTable.css';
import '../../styles/common/buttons.css';

const ReportesTable = ({ 
  reportes, 
  onVerDetalles, 
  onCambiarEstado, 
  onEliminar,
  loading = false 
}) => {
  
  // ✅ REPORTES CON KEYS BASADAS SOLO EN ID (MÁS ESTABLE)
  const reportesConKeys = useMemo(() => {
    if (!reportes || reportes.length === 0) return [];
    
    return reportes.map((reporte, index) => {
      // ✅ KEY SIMPLE BASADA SOLO EN ID
      const stableId = reporte.id || `temp-${index}`;
      
      return {
        ...reporte,
        // ✅ KEY MUY SIMPLE Y ESTABLE
        stableKey: `row-${stableId}`,
        // ✅ DATOS SEGUROS
        safeId: stableId,
        safeDescripcion: reporte.descripcion || 'Sin descripción',
        safeUsuario: reporte.usuario?.nombre || 'Usuario desconocido',
        safeTipo: reporte.tipoProblema?.descripcion || 'Sin tipo',
        safeUbicacion: reporte.ubicacion || 'Sin ubicación',
        safeEstado: reporte.estado || 'pendiente',
        safeFecha: reporte.fecha_reporte || new Date().toISOString()
      };
    });
  }, [reportes]);

  // ✅ ESTADO DE CARGA
  if (loading) {
    return (
      <div className="reportes-table-container">
        <div className="table-loading">
          <div className="loading-spinner">🔄</div>
          <p>Cargando reportes...</p>
        </div>
      </div>
    );
  }

  // ✅ ESTADO VACÍO
  if (!reportesConKeys || reportesConKeys.length === 0) {
    return (
      <div className="reportes-table-container">
        <div className="table-empty">
          <div className="empty-icon">📭</div>
          <h3>No hay reportes</h3>
          <p>No se encontraron reportes con los filtros aplicados</p>
        </div>
      </div>
    );
  }

  return (
    <div className="reportes-table-container">
      <div className="table-header">
        <h6>📋 Lista de Reportes ({reportesConKeys.length})</h6>
      </div>
      
      <div className="table-wrapper">
        <table className="reportes-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Foto</th>
              <th>Usuario</th>
              <th>Tipo</th>
              <th>Descripción</th>
              <th>Ubicación</th>
              <th>Estado</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {reportesConKeys.map((reporte) => (
              <tr key={reporte.stableKey} className="reporte-row">
                <td>
                  #{reporte.safeId}
                </td>
                
                <td>
                  {reporte.foto ? (
                    <img 
                      src={`http://localhost:3000/${reporte.foto}`}
                      alt={reporte.safeDescripcion}
                      className="foto-reporte"
                      style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  ) : (
                    <span>📷</span>
                  )}
                </td>
                
                <td>
                  <div>
                    <strong>{reporte.safeUsuario}</strong>
                    <br />
                    <span style={{ fontSize: '0.8em', color: '#666' }}>
                      ID: {reporte.usuario?.id || 'N/A'}
                    </span>
                  </div>
                </td>
                
                <td>
                  {reporte.safeTipo}
                </td>
                
                <td>
                  {reporte.safeDescripcion.length > 100 
                    ? `${reporte.safeDescripcion.substring(0, 100)}...`
                    : reporte.safeDescripcion
                  }
                </td>
                
                <td>
                  📍 {reporte.safeUbicacion}
                </td>
                
                <td>
                  <span 
                    style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '0.8em',
                      fontWeight: 'bold',
                      backgroundColor: 
                        reporte.safeEstado === 'pendiente' ? '#fff3cd' :
                        reporte.safeEstado === 'en_proceso' ? '#d1ecf1' :
                        reporte.safeEstado === 'resuelto' ? '#d4edda' : '#f8d7da',
                      color:
                        reporte.safeEstado === 'pendiente' ? '#856404' :
                        reporte.safeEstado === 'en_proceso' ? '#0c5460' :
                        reporte.safeEstado === 'resuelto' ? '#155724' : '#721c24'
                    }}
                  >
                    {reporte.safeEstado === 'pendiente' && '⏳'}
                    {reporte.safeEstado === 'en_proceso' && '🔄'}
                    {reporte.safeEstado === 'resuelto' && '✅'}
                    {reporte.safeEstado === 'rechazado' && '❌'}
                    {' '}
                    {reporte.safeEstado.replace('_', ' ').toUpperCase()}
                  </span>
                </td>
                
                <td>
                  {(() => {
                    try {
                      const fecha = new Date(reporte.safeFecha);
                      return isNaN(fecha.getTime()) 
                        ? 'Fecha inválida'
                        : fecha.toLocaleDateString('es-ES') + ' ' + fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
                    } catch {
                      return 'Error fecha';
                    }
                  })()}
                </td>
                
                <td>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button
                      onClick={() => onVerDetalles && onVerDetalles(reporte)}
                      title="Ver detalles"
                      style={{ padding: '4px 8px', fontSize: '0.8em' }}
                    >
                      👁️
                    </button>
                    
                    {reporte.safeEstado === 'pendiente' && (
                      <button
                        onClick={() => onCambiarEstado && onCambiarEstado(reporte.safeId, 'en_proceso')}
                        title="En proceso"
                        style={{ padding: '4px 8px', fontSize: '0.8em' }}
                      >
                        🔄
                      </button>
                    )}
                    
                    {(reporte.safeEstado === 'pendiente' || reporte.safeEstado === 'en_proceso') && (
                      <button
                        onClick={() => onCambiarEstado && onCambiarEstado(reporte.safeId, 'resuelto')}
                        title="Resolver"
                        style={{ padding: '4px 8px', fontSize: '0.8em' }}
                      >
                        ✅
                      </button>
                    )}
                    
                    <button
                      onClick={() => onEliminar && onEliminar(reporte.safeId, reporte.safeDescripcion)}
                      title="Eliminar"
                      style={{ padding: '4px 8px', fontSize: '0.8em' }}
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="table-footer">
        Mostrando {reportesConKeys.length} reportes
      </div>
    </div>
  );
};

// ✅ SIN React.memo - PUEDE CAUSAR PROBLEMAS CON FILTROS RÁPIDOS
export default ReportesTable;