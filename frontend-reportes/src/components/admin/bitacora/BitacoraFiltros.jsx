import React, { useState, useEffect, useMemo } from 'react';
import '../../styles/bitacora/bitacoraFiltros.css';

const BitacoraFiltros = ({ acciones = [], onFiltrosChange }) => {
  
  // ✅ ESTADOS DE FILTROS
  const [filtros, setFiltros] = useState({
    busqueda: '',
    usuario: '',
    accion: '',
    entidad: '',
    fechaInicio: '',
    fechaFin: '',
    ip: '',
    rol: ''
  });

  // ✅ OPCIONES PARA SELECTS
  const opciones = useMemo(() => {
    const usuarios = [...new Set(acciones.map(a => a.usuario?.nombre).filter(Boolean))];
    const tiposAcciones = [...new Set(acciones.map(a => a.accion).filter(Boolean))];
    const entidades = [...new Set(acciones.map(a => a.entidad).filter(Boolean))];
    const roles = [...new Set(acciones.map(a => a.rol?.nombre).filter(Boolean))];
    const ips = [...new Set(acciones.map(a => a.ip).filter(Boolean))];

    return {
      usuarios: usuarios.sort(),
      acciones: tiposAcciones.sort(),
      entidades: entidades.sort(),
      roles: roles.sort(),
      ips: ips.sort()
    };
  }, [acciones]);

  // ✅ APLICAR FILTROS
  useEffect(() => {
    const accionesFiltradas = acciones.filter(accion => {
      // Filtro de búsqueda general
      if (filtros.busqueda) {
        const busqueda = filtros.busqueda.toLowerCase();
        const cumpleBusqueda = [
          accion.descripcion,
          accion.usuario?.nombre,
          accion.accion,
          accion.entidad,
          accion.ip
        ].some(campo => 
          campo?.toLowerCase().includes(busqueda)
        );
        if (!cumpleBusqueda) return false;
      }

      // Filtro por usuario
      if (filtros.usuario && accion.usuario?.nombre !== filtros.usuario) {
        return false;
      }

      // Filtro por acción
      if (filtros.accion && accion.accion !== filtros.accion) {
        return false;
      }

      // Filtro por entidad
      if (filtros.entidad && accion.entidad !== filtros.entidad) {
        return false;
      }

      // Filtro por rol
      if (filtros.rol && accion.rol?.nombre !== filtros.rol) {
        return false;
      }

      // Filtro por IP
      if (filtros.ip && accion.ip !== filtros.ip) {
        return false;
      }

      // Filtro por fecha de inicio
      if (filtros.fechaInicio) {
        const fechaAccion = new Date(accion.fecha);
        const fechaInicio = new Date(filtros.fechaInicio);
        if (fechaAccion < fechaInicio) return false;
      }

      // Filtro por fecha de fin
      if (filtros.fechaFin) {
        const fechaAccion = new Date(accion.fecha);
        const fechaFin = new Date(filtros.fechaFin + 'T23:59:59');
        if (fechaAccion > fechaFin) return false;
      }

      return true;
    });

    console.log(`🔄 [FILTROS BITÁCORA] ${accionesFiltradas.length} registros filtrados`);
    onFiltrosChange(accionesFiltradas);
  }, [filtros, acciones, onFiltrosChange]);

  // ✅ MANEJAR CAMBIOS EN FILTROS
  const handleFiltroChange = (campo, valor) => {
    setFiltros(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  // ✅ LIMPIAR FILTROS
  const limpiarFiltros = () => {
    setFiltros({
      busqueda: '',
      usuario: '',
      accion: '',
      entidad: '',
      fechaInicio: '',
      fechaFin: '',
      ip: '',
      rol: ''
    });
  };

  // ✅ FILTROS RÁPIDOS
  const aplicarFiltroRapido = (tipo) => {
    const hoy = new Date().toISOString().split('T')[0];
    const ayer = new Date(Date.now() - 24*60*60*1000).toISOString().split('T')[0];
    const semana = new Date(Date.now() - 7*24*60*60*1000).toISOString().split('T')[0];

    switch (tipo) {
      case 'hoy':
        setFiltros(prev => ({ ...prev, fechaInicio: hoy, fechaFin: hoy }));
        break;
      case 'ayer':
        setFiltros(prev => ({ ...prev, fechaInicio: ayer, fechaFin: ayer }));
        break;
      case 'semana':
        setFiltros(prev => ({ ...prev, fechaInicio: semana, fechaFin: hoy }));
        break;
      case 'accesos':
        setFiltros(prev => ({ ...prev, accion: 'acceso' }));
        break;
      case 'usuarios':
        setFiltros(prev => ({ ...prev, entidad: 'usuario' }));
        break;
      default:
        break;
    }
  };

  return (
    <div className="bitacora-filtros-container">
      
      {/* ✅ HEADER DE FILTROS */}
      <div className="filtros-header">
        <h6>🔍 Filtros de Bitácora</h6>
        <div className="filtros-actions">
          <span className="filtros-count">
            {acciones.length} registros totales
          </span>
          <button 
            onClick={limpiarFiltros}
            className="btn-limpiar"
            title="Limpiar todos los filtros"
          >
            🧹 Limpiar
          </button>
        </div>
      </div>

      {/* ✅ FILTROS RÁPIDOS */}
      <div className="filtros-rapidos">
        <span className="filtros-rapidos-label">Filtros rápidos:</span>
        <div className="filtros-rapidos-buttons">
          <button onClick={() => aplicarFiltroRapido('hoy')}>📅 Hoy</button>
          <button onClick={() => aplicarFiltroRapido('ayer')}>📆 Ayer</button>
          <button onClick={() => aplicarFiltroRapido('semana')}>📊 Esta semana</button>
          <button onClick={() => aplicarFiltroRapido('accesos')}>🔐 Solo accesos</button>
          <button onClick={() => aplicarFiltroRapido('usuarios')}>👥 Solo usuarios</button>
        </div>
      </div>

      {/* ✅ FILTROS PRINCIPALES */}
      <div className="filtros-grid">
        
        {/* Búsqueda general */}
        <div className="filtro-item filtro-busqueda">
          <label>🔍 Búsqueda general</label>
          <input
            type="text"
            value={filtros.busqueda}
            onChange={(e) => handleFiltroChange('busqueda', e.target.value)}
            placeholder="Buscar en descripción, usuario, acción..."
          />
        </div>

        {/* Filtro por usuario */}
        <div className="filtro-item">
          <label>👤 Usuario</label>
          <select
            value={filtros.usuario}
            onChange={(e) => handleFiltroChange('usuario', e.target.value)}
          >
            <option value="">Todos los usuarios</option>
            {opciones.usuarios.map(usuario => (
              <option key={usuario} value={usuario}>{usuario}</option>
            ))}
          </select>
        </div>

        {/* Filtro por acción */}
        <div className="filtro-item">
          <label>⚡ Acción</label>
          <select
            value={filtros.accion}
            onChange={(e) => handleFiltroChange('accion', e.target.value)}
          >
            <option value="">Todas las acciones</option>
            {opciones.acciones.map(accion => (
              <option key={accion} value={accion}>
                {getActionIcon(accion)} {formatActionName(accion)}
              </option>
            ))}
          </select>
        </div>

        {/* Filtro por entidad */}
        <div className="filtro-item">
          <label>🎯 Entidad</label>
          <select
            value={filtros.entidad}
            onChange={(e) => handleFiltroChange('entidad', e.target.value)}
          >
            <option value="">Todas las entidades</option>
            {opciones.entidades.map(entidad => (
              <option key={entidad} value={entidad}>{entidad}</option>
            ))}
          </select>
        </div>

        {/* Filtro por rol */}
        <div className="filtro-item">
          <label>🛡️ Rol</label>
          <select
            value={filtros.rol}
            onChange={(e) => handleFiltroChange('rol', e.target.value)}
          >
            <option value="">Todos los roles</option>
            {opciones.roles.map(rol => (
              <option key={rol} value={rol}>{rol}</option>
            ))}
          </select>
        </div>

        {/* Filtro por IP */}
        <div className="filtro-item">
          <label>🌐 Dirección IP</label>
          <select
            value={filtros.ip}
            onChange={(e) => handleFiltroChange('ip', e.target.value)}
          >
            <option value="">Todas las IPs</option>
            {opciones.ips.map(ip => (
              <option key={ip} value={ip}>{ip}</option>
            ))}
          </select>
        </div>

        {/* Filtro por fecha inicio */}
        <div className="filtro-item">
          <label>📅 Fecha inicio</label>
          <input
            type="date"
            value={filtros.fechaInicio}
            onChange={(e) => handleFiltroChange('fechaInicio', e.target.value)}
          />
        </div>

        {/* Filtro por fecha fin */}
        <div className="filtro-item">
          <label>📅 Fecha fin</label>
          <input
            type="date"
            value={filtros.fechaFin}
            onChange={(e) => handleFiltroChange('fechaFin', e.target.value)}
          />
        </div>

      </div>

      {/* ✅ INDICADOR DE FILTROS ACTIVOS */}
      <div className="filtros-activos">
        {Object.entries(filtros).filter(([, valor]) => valor).length > 0 && (
          <div className="filtros-activos-lista">
            <span className="filtros-activos-label">Filtros activos:</span>
            {Object.entries(filtros)
              .filter(([, valor]) => valor)
              .map(([campo, valor]) => (
                <span key={campo} className="filtro-activo">
                  <span className="filtro-activo-campo">{getFiltroLabel(campo)}:</span>
                  <span className="filtro-activo-valor">{valor}</span>
                  <button 
                    onClick={() => handleFiltroChange(campo, '')}
                    className="filtro-activo-remover"
                    title="Remover filtro"
                  >
                    ×
                  </button>
                </span>
              ))
            }
          </div>
        )}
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
    'eliminar_reporte': '❌'
  };
  return iconos[accion] || '⚡';
};

const formatActionName = (accion) => {
  return accion
    .replace(/_/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
};

const getFiltroLabel = (campo) => {
  const labels = {
    'busqueda': 'Búsqueda',
    'usuario': 'Usuario',
    'accion': 'Acción',
    'entidad': 'Entidad',
    'fechaInicio': 'Desde',
    'fechaFin': 'Hasta',
    'ip': 'IP',
    'rol': 'Rol'
  };
  return labels[campo] || campo;
};

export default BitacoraFiltros;