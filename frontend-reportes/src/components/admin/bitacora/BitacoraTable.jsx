import React, { useMemo } from 'react';
import '../../styles/bitacora/bitacoraTable.css';

const BitacoraTable = ({ 
  acciones, 
  onVerDetalles, 
  loading = false 
}) => {
  
  // ✅ ACCIONES CON KEYS ESTABLES
  const accionesConKeys = useMemo(() => {
    if (!acciones || acciones.length === 0) return [];
    
    return acciones.map((accion, index) => ({
      ...accion,
      stableKey: `bitacora-${accion.id || index}`,
      safeId: accion.id || index,
      safeFecha: accion.fecha || new Date().toISOString(),
      safeUsuario: accion.usuario?.nombre || 'Sistema',
      safeRol: accion.rol?.nombre || 'N/A',
      safeAccion: accion.accion || 'Desconocida',
      safeEntidad: accion.entidad || 'N/A',
      safeDescripcion: accion.descripcion || 'Sin descripción',
      safeIp: accion.ip || 'N/A'
    }));
  }, [acciones]);

  // ✅ ESTADO DE CARGA
  if (loading) {
    return (
      <div className="bitacora-table-container">
        <div className="table-loading">
          <div className="loading-spinner">🔄</div>
          <p>Cargando registros de bitácora...</p>
        </div>
      </div>
    );
  }

  // ✅ ESTADO VACÍO
  if (!accionesConKeys || accionesConKeys.length === 0) {
    return (
      <div className="bitacora-table-container">
        <div className="table-empty">
          <div className="empty-icon">📝</div>
          <h3>No hay registros</h3>
          <p>No se encontraron registros de bitácora con los filtros aplicados</p>
        </div>
      </div>
    );
  }

  // ✅ FORMATEAR FECHA
  const formatearFecha = (fecha) => {
    try {
      const date = new Date(fecha);
      return {
        fecha: date.toLocaleDateString('es-ES'),
        hora: date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
        completa: date.toLocaleDateString('es-ES') + ' ' + date.toLocaleTimeString('es-ES')
      };
    } catch {
      return { fecha: 'Error', hora: 'Error', completa: 'Fecha inválida' };
    }
  };

  // ✅ OBTENER ICONO DE ACCIÓN
  const getActionIcon = (accion) => {
    const iconos = {
      'acceso': '🔐',
      'listar_usuarios': '👥',
      'actualizar_usuario': '✏️',
      'crear_usuario': '➕',
      'eliminar_usuario': '🗑️',
      'listar_reportes': '📋',
      'actualizar_reporte': '📝',
      'eliminar_reporte': '❌',
      'exportar': '📤',
      'importar': '📥'
    };
    return iconos[accion] || '⚡';
  };

  // ✅ OBTENER COLOR DE ACCIÓN
  const getActionColor = (accion) => {
    const colores = {
      'acceso': '#28a745',
      'listar_usuarios': '#17a2b8',
      'actualizar_usuario': '#ffc107',
      'crear_usuario': '#007bff',
      'eliminar_usuario': '#dc3545',
      'listar_reportes': '#6f42c1',
      'actualizar_reporte': '#fd7e14',
      'eliminar_reporte': '#dc3545'
    };
    return colores[accion] || '#6c757d';
  };

  // ✅ FORMATEAR NOMBRE DE ACCIÓN
  const formatActionName = (accion) => {
    return accion
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
  };

  // ✅ OBTENER PRIORIDAD DE ACCIÓN
  const getActionPriority = (accion) => {
    const criticas = ['eliminar_usuario', 'eliminar_reporte', 'acceso'];
    const importantes = ['crear_usuario', 'actualizar_usuario', 'actualizar_reporte'];
    
    if (criticas.includes(accion)) return 'critica';
    if (importantes.includes(accion)) return 'importante';
    return 'normal';
  };

  return (
    <div className="bitacora-table-container">
      
      {/* ✅ HEADER DE LA TABLA */}
      <div className="table-header">
        <h6>📋 Registro de Actividades ({accionesConKeys.length})</h6>
        <div className="table-actions">
          <span className="table-info">
            Mostrando {accionesConKeys.length} registros
          </span>
        </div>
      </div>
      
      {/* ✅ TABLA RESPONSIVA */}
      <div className="table-wrapper">
        <table className="bitacora-table">
          <thead>
            <tr>
              <th>📅 Fecha y Hora</th>
              <th>👤 Usuario</th>
              <th>🛡️ Rol</th>
              <th>⚡ Acción</th>
              <th>🎯 Entidad</th>
              <th>📝 Descripción</th>
              <th>🌐 IP</th>
              <th>🔍 Acciones</th>
            </tr>
          </thead>
          <tbody>
            {accionesConKeys.map((accion) => {
              const fechaInfo = formatearFecha(accion.safeFecha);
              const prioridad = getActionPriority(accion.safeAccion);
              
              return (
                <tr 
                  key={accion.stableKey} 
                  className={`bitacora-row priority-${prioridad}`}
                >
                  
                  {/* Fecha y hora */}
                  <td className="fecha-cell">
                    <div className="fecha-container">
                      <span className="fecha-dia">{fechaInfo.fecha}</span>
                      <span className="fecha-hora">{fechaInfo.hora}</span>
                    </div>
                  </td>
                  
                  {/* Usuario */}
                  <td className="usuario-cell">
                    <div className="usuario-info">
                      <span className="usuario-nombre">{accion.safeUsuario}</span>
                      <span className="usuario-id">ID: {accion.usuario?.id || 'N/A'}</span>
                    </div>
                  </td>
                  
                  {/* Rol */}
                  <td className="rol-cell">
                    <span className="rol-badge">
                      {accion.safeRol}
                    </span>
                  </td>
                  
                  {/* Acción */}
                  <td className="accion-cell">
                    <div className="accion-container">
                      <span 
                        className="accion-badge"
                        style={{ 
                          backgroundColor: getActionColor(accion.safeAccion) + '20',
                          color: getActionColor(accion.safeAccion),
                          border: `1px solid ${getActionColor(accion.safeAccion)}40`
                        }}
                      >
                        {getActionIcon(accion.safeAccion)} {formatActionName(accion.safeAccion)}
                      </span>
                      {prioridad === 'critica' && (
                        <span className="prioridad-indicator critica" title="Acción crítica">🔴</span>
                      )}
                      {prioridad === 'importante' && (
                        <span className="prioridad-indicator importante" title="Acción importante">🟡</span>
                      )}
                    </div>
                  </td>
                  
                  {/* Entidad */}
                  <td className="entidad-cell">
                    <span className="entidad-badge">
                      {getEntityIcon(accion.safeEntidad)} {accion.safeEntidad}
                    </span>
                  </td>
                  
                  {/* Descripción */}
                  <td className="descripcion-cell">
                    <div className="descripcion-content">
                      {accion.safeDescripcion.length > 50 
                        ? `${accion.safeDescripcion.substring(0, 50)}...`
                        : accion.safeDescripcion
                      }
                    </div>
                  </td>
                  
                  {/* IP */}
                  <td className="ip-cell">
                    <span className="ip-badge">
                      {accion.safeIp === '::1' ? '🏠 Local' : `🌐 ${accion.safeIp}`}
                    </span>
                  </td>
                  
                  {/* Acciones */}
                  <td className="acciones-cell">
                    <div className="acciones-buttons">
                      <button
                        onClick={() => onVerDetalles && onVerDetalles(accion)}
                        className="btn-accion btn-ver"
                        title="Ver detalles completos"
                      >
                        👁️
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {/* ✅ FOOTER DE LA TABLA */}
      <div className="table-footer">
        <div className="footer-info">
          <span>Mostrando {accionesConKeys.length} registros</span>
        </div>
        <div className="footer-legend">
          <span className="legend-item">
            🔴 <span>Crítica</span>
          </span>
          <span className="legend-item">
            🟡 <span>Importante</span>
          </span>
          <span className="legend-item">
            ⚪ <span>Normal</span>
          </span>
        </div>
      </div>
    </div>
  );
};

// ✅ FUNCIÓN AUXILIAR PARA ICONOS DE ENTIDAD
const getEntityIcon = (entidad) => {
  const iconos = {
    'usuario': '👤',
    'reporte': '📋',
    'sistema': '⚙️',
    'configuracion': '🔧',
    'backup': '💾'
  };
  return iconos[entidad] || '📄';
};

export default BitacoraTable;