import React, { useState, useEffect, useCallback, useMemo } from 'react';
import '../../styles/reportes/reportesFiltros.css';
import '../../styles/common/forms.css';

const ReportesFiltros = ({ reportes = [], onFiltrosChange }) => {
  // ✅ ESTADOS DE FILTROS
  const [filtros, setFiltros] = useState({
    busqueda: '',
    tipo: '',
    estado: '',
    fechaDesde: '',
    fechaHasta: '',
    usuario: '',
    prioridad: ''
  });

  // ✅ OPCIONES ESTABLES CON useMemo
  const opciones = useMemo(() => {
    if (!reportes || reportes.length === 0) {
      return {
        tipos: [],
        usuarios: [],
        estados: [
          { value: 'pendiente', label: '⏳ Pendiente' },
          { value: 'en_proceso', label: '🔄 En Proceso' },
          { value: 'resuelto', label: '✅ Resuelto' },
          { value: 'rechazado', label: '❌ Rechazado' }
        ],
        prioridades: [
          { value: 'alta', label: '🔴 Alta' },
          { value: 'media', label: '🟡 Media' },
          { value: 'baja', label: '🟢 Baja' }
        ]
      };
    }

    // Extraer usuarios únicos
    const usuariosSet = new Set();
    const tiposSet = new Set();

    reportes.forEach(reporte => {
      // Usuarios
      const usuario = reporte.usuario?.nombre || reporte.nombreUsuario || '';
      if (usuario.trim()) {
        usuariosSet.add(usuario.trim());
      }

      // Tipos
      const tipo = reporte.tipoProblema?.descripcion || reporte.tipoDescripcion || '';
      if (tipo.trim()) {
        tiposSet.add(tipo.trim());
      }
    });

    return {
      tipos: Array.from(tiposSet).sort().map(tipo => ({ value: tipo, label: tipo })),
      usuarios: Array.from(usuariosSet).sort().map(usuario => ({ value: usuario, label: usuario })),
      estados: [
        { value: 'pendiente', label: '⏳ Pendiente' },
        { value: 'en_proceso', label: '🔄 En Proceso' },
        { value: 'resuelto', label: '✅ Resuelto' },
        { value: 'rechazado', label: '❌ Rechazado' }
      ],
      prioridades: [
        { value: 'alta', label: '🔴 Alta' },
        { value: 'media', label: '🟡 Media' },
        { value: 'baja', label: '🟢 Baja' }
      ]
    };
  }, [reportes]);

  // ✅ APLICAR FILTROS CON useMemo - SIN useEffect INFINITO
  const reportesFiltrados = useMemo(() => {
    if (!reportes || reportes.length === 0) return [];

    return reportes.filter(reporte => {
      // Filtro de búsqueda
      if (filtros.busqueda) {
        const busqueda = filtros.busqueda.toLowerCase();
        const texto = [
          reporte.descripcion || '',
          reporte.ubicacion || '',
          reporte.usuario?.nombre || '',
          reporte.tipoProblema?.descripcion || '',
          reporte.id?.toString() || ''
        ].join(' ').toLowerCase();
        if (!texto.includes(busqueda)) return false;
      }

      // Filtro de tipo
      if (filtros.tipo) {
        const tipo = reporte.tipoProblema?.descripcion || reporte.tipoDescripcion || '';
        if (tipo !== filtros.tipo) return false;
      }

      // Filtro de estado
      if (filtros.estado) {
        if (reporte.estado !== filtros.estado) return false;
      }

      // ✅ FILTRO DE USUARIO - COMPARACIÓN EXACTA
      if (filtros.usuario) {
        const usuario = reporte.usuario?.nombre || reporte.nombreUsuario || '';
        if (usuario !== filtros.usuario) return false;
      }

      // Filtro de prioridad
      if (filtros.prioridad) {
        const prioridad = reporte.prioridad || 'media';
        if (prioridad !== filtros.prioridad) return false;
      }

      // Filtros de fecha
      if (filtros.fechaDesde) {
        const fechaDesde = new Date(filtros.fechaDesde);
        const fechaReporte = new Date(reporte.fecha_reporte || reporte.fechaReporte);
        if (fechaReporte < fechaDesde) return false;
      }

      if (filtros.fechaHasta) {
        const fechaHasta = new Date(filtros.fechaHasta);
        fechaHasta.setHours(23, 59, 59, 999);
        const fechaReporte = new Date(reporte.fecha_reporte || reporte.fechaReporte);
        if (fechaReporte > fechaHasta) return false;
      }

      return true;
    });
  }, [reportes, filtros]);

  // ✅ ENVIAR REPORTES FILTRADOS - SOLO CUANDO CAMBIEN LOS RESULTADOS
  useEffect(() => {
    if (onFiltrosChange) {
      onFiltrosChange(reportesFiltrados);
    }
  }, [reportesFiltrados]); // ✅ SOLO DEPENDE DE reportesFiltrados, NO de onFiltrosChange

  // ✅ MANEJAR CAMBIOS DE FILTROS
  const handleFiltroChange = useCallback((campo, valor) => {
    console.log(`🔄 [FILTROS] ${campo}:`, valor);
    setFiltros(prev => ({
      ...prev,
      [campo]: valor
    }));
  }, []);

  // ✅ LIMPIAR FILTROS
  const limpiarFiltros = useCallback(() => {
    console.log('🧹 [FILTROS] Limpiando filtros');
    setFiltros({
      busqueda: '',
      tipo: '',
      estado: '',
      fechaDesde: '',
      fechaHasta: '',
      usuario: '',
      prioridad: ''
    });
  }, []);

  const hayFiltrosActivos = Object.values(filtros).some(valor => valor && valor.trim() !== '');

  return (
    <div className="reportes-filtros">
      <div className="filtros-header">
        <h6>🔍 Filtros de Búsqueda</h6>
        <span className="filtros-count">
          {reportesFiltrados.length} de {reportes.length} reportes
        </span>
      </div>

      <div className="filtros-grid">
        {/* ✅ BÚSQUEDA GENERAL */}
        <div className="filtro-item filtro-busqueda">
          <label className="filtro-label">Búsqueda general</label>
          <input
            type="text"
            placeholder="🔍 Buscar..."
            value={filtros.busqueda}
            onChange={(e) => handleFiltroChange('busqueda', e.target.value)}
            className="filtro-input"
          />
        </div>

        {/* ✅ TIPO DE PROBLEMA */}
        <div className="filtro-item">
          <label className="filtro-label">Tipo de problema</label>
          <select
            value={filtros.tipo}
            onChange={(e) => handleFiltroChange('tipo', e.target.value)}
            className="filtro-select"
          >
            <option value="">Todos los tipos ({opciones.tipos.length})</option>
            {opciones.tipos.map((tipo, index) => (
              <option key={`tipo-${index}`} value={tipo.value}>
                {tipo.label}
              </option>
            ))}
          </select>
        </div>

        {/* ✅ ESTADO */}
        <div className="filtro-item">
          <label className="filtro-label">Estado</label>
          <select
            value={filtros.estado}
            onChange={(e) => handleFiltroChange('estado', e.target.value)}
            className="filtro-select"
          >
            <option value="">Todos los estados</option>
            {opciones.estados.map((estado, index) => (
              <option key={`estado-${index}`} value={estado.value}>
                {estado.label}
              </option>
            ))}
          </select>
        </div>

        {/* ✅ USUARIO - SIMPLIFICADO */}
        <div className="filtro-item">
          <label className="filtro-label">Usuario</label>
          <select
            value={filtros.usuario}
            onChange={(e) => handleFiltroChange('usuario', e.target.value)}
            className="filtro-select"
          >
            <option value="">Todos los usuarios ({opciones.usuarios.length})</option>
            {opciones.usuarios.map((usuario, index) => (
              <option key={`usuario-${index}`} value={usuario.value}>
                {usuario.label}
              </option>
            ))}
          </select>
        </div>

        {/* ✅ PRIORIDAD */}
        <div className="filtro-item">
          <label className="filtro-label">Prioridad</label>
          <select
            value={filtros.prioridad}
            onChange={(e) => handleFiltroChange('prioridad', e.target.value)}
            className="filtro-select"
          >
            <option value="">Todas las prioridades</option>
            {opciones.prioridades.map((prioridad, index) => (
              <option key={`prioridad-${index}`} value={prioridad.value}>
                {prioridad.label}
              </option>
            ))}
          </select>
        </div>

        {/* ✅ FECHA DESDE */}
        <div className="filtro-item">
          <label className="filtro-label">Fecha desde</label>
          <input
            type="date"
            value={filtros.fechaDesde}
            onChange={(e) => handleFiltroChange('fechaDesde', e.target.value)}
            className="filtro-input"
          />
        </div>

        {/* ✅ FECHA HASTA */}
        <div className="filtro-item">
          <label className="filtro-label">Fecha hasta</label>
          <input
            type="date"
            value={filtros.fechaHasta}
            onChange={(e) => handleFiltroChange('fechaHasta', e.target.value)}
            className="filtro-input"
          />
        </div>
      </div>

      {/* ✅ ACCIONES */}
      <div className="filtros-actions">
        <button
          onClick={limpiarFiltros}
          disabled={!hayFiltrosActivos}
          className="btn-limpiar"
        >
          🗑️ Limpiar filtros
        </button>
        
        <div className="filtros-stats">
          {hayFiltrosActivos && (
            <span className="filtros-active">
              🎯 Filtros activos
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default React.memo(ReportesFiltros);