import React, { useMemo } from 'react';
import '../../styles/reportes/reportesStats.css';
import '../../styles/common/cards.css';

const ReportesStats = ({ reportes, reportesFiltrados }) => {
  
  // ✅ CALCULAR ESTADÍSTICAS
  const estadisticas = useMemo(() => {
    const total = reportes.length;
    const filtrados = reportesFiltrados.length;
    
    const pendientes = reportes.filter(r => r.estado === 'pendiente').length;
    const enProceso = reportes.filter(r => r.estado === 'en_proceso').length;
    const resueltos = reportes.filter(r => r.estado === 'resuelto').length;
    const rechazados = reportes.filter(r => r.estado === 'rechazado').length;
    
    // Reportes de hoy
    const hoy = new Date().toDateString();
    const reportesHoy = reportes.filter(r => {
      const fechaReporte = new Date(r.fecha_reporte).toDateString();
      return fechaReporte === hoy;
    }).length;
    
    // Reportes de esta semana
    const inicioSemana = new Date();
    inicioSemana.setDate(inicioSemana.getDate() - inicioSemana.getDay());
    const reportesSemana = reportes.filter(r => {
      const fechaReporte = new Date(r.fecha_reporte);
      return fechaReporte >= inicioSemana;
    }).length;
    
    // Reportes de este mes
    const inicioMes = new Date();
    inicioMes.setDate(1);
    const reportesMes = reportes.filter(r => {
      const fechaReporte = new Date(r.fecha_reporte);
      return fechaReporte >= inicioMes;
    }).length;
    
    // Tipos más comunes
    const tiposCount = {};
    reportes.forEach(r => {
      const tipo = r.tipoProblema?.descripcion || 'Sin tipo';
      tiposCount[tipo] = (tiposCount[tipo] || 0) + 1;
    });
    
    const tipoMasComun = Object.entries(tiposCount)
      .sort(([,a], [,b]) => b - a)[0] || ['Sin datos', 0];
    
    // Porcentajes
    const porcentajePendientes = total > 0 ? (pendientes / total * 100).toFixed(1) : 0;
    const porcentajeResueltos = total > 0 ? (resueltos / total * 100).toFixed(1) : 0;
    
    // Tendencias
    const semanaAnterior = new Date();
    semanaAnterior.setDate(semanaAnterior.getDate() - 14);
    const finSemanaAnterior = new Date();
    finSemanaAnterior.setDate(finSemanaAnterior.getDate() - 7);
    
    const reportesSemanaAnterior = reportes.filter(r => {
      const fechaReporte = new Date(r.fecha_reporte);
      return fechaReporte >= semanaAnterior && fechaReporte < finSemanaAnterior;
    }).length;
    
    const tendencia = reportesSemana - reportesSemanaAnterior;
    
    return {
      total,
      filtrados,
      pendientes,
      enProceso,
      resueltos,
      rechazados,
      reportesHoy,
      reportesSemana,
      reportesMes,
      tipoMasComun,
      porcentajePendientes,
      porcentajeResueltos,
      tendencia
    };
  }, [reportes, reportesFiltrados]);

  // ✅ COMPONENTE DE TARJETA ESTADÍSTICA MEJORADA
  const StatCard = ({ titulo, valor, icono, color, descripcion, tendencia, destacar = false }) => (
    <div className={`stat-card-advanced ${color}`}>
      <div className="stat-icon">{icono}</div>
      <div className={`stat-value ${destacar ? 'highlight big-number' : ''}`}>
        {valor.toLocaleString()}
      </div>
      <div className="stat-title">{titulo}</div>
      {descripcion && (
        <div className="stat-description">{descripcion}</div>
      )}
      {tendencia !== undefined && (
        <div className="stat-trend">
          <span className={`trend-indicator ${
            tendencia > 0 ? 'trend-up' : 
            tendencia < 0 ? 'trend-down' : 'trend-neutral'
          }`}>
            {tendencia > 0 ? '📈' : tendencia < 0 ? '📉' : '➡️'}
            {tendencia > 0 ? '+' : ''}{tendencia}
          </span>
          <small>vs. semana anterior</small>
        </div>
      )}
    </div>
  );

  return (
    <div className="reportes-stats-container">
      {/* ✅ ESTADÍSTICAS PRINCIPALES CON DISEÑO MEJORADO */}
      <StatCard
        titulo="Total Reportes"
        valor={estadisticas.total}
        icono="📊"
        color="total"
        descripcion="Total de reportes en el sistema"
        destacar={true}
      />
      
      <StatCard
        titulo="Pendientes"
        valor={estadisticas.pendientes}
        icono="⏳"
        color="pending"
        descripcion={`${estadisticas.porcentajePendientes}% del total`}
        destacar={estadisticas.pendientes > 0}
      />
      
      <StatCard
        titulo="En Proceso"
        valor={estadisticas.enProceso}
        icono="🔄"
        color="process"
        descripcion="Reportes siendo atendidos"
      />
      
      <StatCard
        titulo="Resueltos"
        valor={estadisticas.resueltos}
        icono="✅"
        color="resolved"
        descripcion={`${estadisticas.porcentajeResueltos}% del total`}
      />
      
      <StatCard
        titulo="Hoy"
        valor={estadisticas.reportesHoy}
        icono="📅"
        color="today"
        descripcion="Reportes creados hoy"
      />
      
      <StatCard
        titulo="Esta Semana"
        valor={estadisticas.reportesSemana}
        icono="📈"
        color="process"
        descripcion="Reportes de los últimos 7 días"
        tendencia={estadisticas.tendencia}
      />

      {/* ✅ MINI ESTADÍSTICAS REDISEÑADAS */}
      <div style={{ gridColumn: '1 / -1' }}>
        <div className="mini-stats">
          <div className="mini-stat-card">
            <span className="mini-stat-number">{estadisticas.reportesMes}</span>
            <span className="mini-stat-label">Este Mes</span>
          </div>
          
          <div className="mini-stat-card">
            <span className="mini-stat-number">{estadisticas.rechazados}</span>
            <span className="mini-stat-label">Rechazados</span>
          </div>
          
          <div className="mini-stat-card">
            <span className="mini-stat-number">{estadisticas.filtrados}</span>
            <span className="mini-stat-label">Mostrados</span>
          </div>
          
          <div className="mini-stat-card">
            <span className="mini-stat-number">{estadisticas.tipoMasComun[1]}</span>
            <span className="mini-stat-label">
              {estadisticas.tipoMasComun[0].substring(0, 12)}
              {estadisticas.tipoMasComun[0].length > 12 ? '...' : ''}
            </span>
          </div>
        </div>
      </div>

      {/* ✅ RESUMEN DEL SISTEMA MEJORADO */}
      <div className="system-summary">
        <h6>
          <span className={`status-indicator ${
            estadisticas.pendientes > estadisticas.resueltos ? 'warning' : 'good'
          }`}></span>
          📋 Estado del Sistema
        </h6>
        <div className="summary-grid">
          <div className="summary-item">
            <strong>Tasa de resolución:</strong> {estadisticas.porcentajeResueltos}%
          </div>
          <div className="summary-item">
            <strong>Tipo más reportado:</strong> {estadisticas.tipoMasComun[0]}
          </div>
          <div className="summary-item">
            <strong>Promedio diario:</strong> {(estadisticas.total / 30).toFixed(1)} reportes
          </div>
          <div className="summary-item">
            <strong>Rendimiento:</strong> 
            {estadisticas.pendientes > estadisticas.resueltos ? 
              ' 🔴 Requiere atención' : 
              ' 🟢 Funcionando bien'
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportesStats;