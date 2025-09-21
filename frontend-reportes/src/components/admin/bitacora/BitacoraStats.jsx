import React, { useMemo } from 'react';
import '../../styles/bitacora/bitacoraStats.css';

const BitacoraStats = ({ acciones = [], accionesFiltradas = [] }) => {
  
  // ✅ CÁLCULOS ESTADÍSTICOS
  const estadisticas = useMemo(() => {
    const total = acciones.length;
    const filtradas = accionesFiltradas.length;
    
    // Acciones por tipo
    const tiposAcciones = accionesFiltradas.reduce((acc, accion) => {
      acc[accion.accion] = (acc[accion.accion] || 0) + 1;
      return acc;
    }, {});

    // Acciones de hoy
    const hoy = new Date().toDateString();
    const accionesHoy = accionesFiltradas.filter(a => 
      new Date(a.fecha).toDateString() === hoy
    ).length;

    // Usuarios más activos
    const usuariosActivos = accionesFiltradas.reduce((acc, accion) => {
      const usuario = accion.usuario?.nombre || 'Sistema';
      acc[usuario] = (acc[usuario] || 0) + 1;
      return acc;
    }, {});

    const usuarioMasActivo = Object.entries(usuariosActivos)
      .sort(([,a], [,b]) => b - a)[0] || ['N/A', 0];

    // Entidades más afectadas
    const entidades = accionesFiltradas.reduce((acc, accion) => {
      acc[accion.entidad] = (acc[accion.entidad] || 0) + 1;
      return acc;
    }, {});

    const entidadMasAfectada = Object.entries(entidades)
      .sort(([,a], [,b]) => b - a)[0] || ['N/A', 0];

    return {
      total,
      filtradas,
      accionesHoy,
      tiposAcciones,
      usuarioMasActivo,
      entidadMasAfectada,
      porcentajeFiltrado: total > 0 ? ((filtradas / total) * 100).toFixed(1) : 0
    };
  }, [acciones, accionesFiltradas]);

  return (
    <div className="bitacora-stats-container">
      <div className="stats-header">
        <h6>📊 Estadísticas de Bitácora</h6>
        <span className="stats-subtitle">
          Análisis de actividades del sistema
        </span>
      </div>

      <div className="stats-grid">
        {/* Total de registros */}
        <div className="stat-card total">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <span className="stat-number">{estadisticas.filtradas}</span>
            <span className="stat-label">Total Registros</span>
            <span className="stat-detail">
              {estadisticas.porcentajeFiltrado}% del total
            </span>
          </div>
        </div>

        {/* Acciones de hoy */}
        <div className="stat-card today">
          <div className="stat-icon">🕐</div>
          <div className="stat-content">
            <span className="stat-number">{estadisticas.accionesHoy}</span>
            <span className="stat-label">Hoy</span>
            <span className="stat-detail">
              {new Date().toLocaleDateString('es-ES')}
            </span>
          </div>
        </div>

        {/* Usuario más activo */}
        <div className="stat-card user">
          <div className="stat-icon">👤</div>
          <div className="stat-content">
            <span className="stat-number">{estadisticas.usuarioMasActivo[1]}</span>
            <span className="stat-label">Usuario Activo</span>
            <span className="stat-detail">
              {estadisticas.usuarioMasActivo[0]}
            </span>
          </div>
        </div>

        {/* Entidad más afectada */}
        <div className="stat-card entity">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <span className="stat-number">{estadisticas.entidadMasAfectada[1]}</span>
            <span className="stat-label">Entidad Principal</span>
            <span className="stat-detail">
              {estadisticas.entidadMasAfectada[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Resumen de tipos de acciones */}
      <div className="actions-summary">
        <h6>🔄 Tipos de Acciones</h6>
        <div className="actions-list">
          {Object.entries(estadisticas.tiposAcciones)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([accion, cantidad]) => (
              <div key={accion} className="action-item">
                <span className="action-name">
                  {getActionIcon(accion)} {formatActionName(accion)}
                </span>
                <span className="action-count">{cantidad}</span>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
};

// ✅ FUNCIONES AUXILIARES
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

const formatActionName = (accion) => {
  return accion
    .replace(/_/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
};

export default BitacoraStats;