import React, { useState } from 'react';
import '../../styles/reportes/reportesExport.css';

const ReportesExport = ({ reportes, reportesFiltrados }) => {
  const [exportando, setExportando] = useState(false);

  // ✅ EXPORTAR CSV MEJORADO
  const exportarCSV = async () => {
    if (!reportesFiltrados || reportesFiltrados.length === 0) {
      alert('No hay datos para exportar');
      return;
    }

    setExportando(true);
    
    try {
      // Headers del CSV
      const headers = [
        'ID',
        'Usuario',
        'Tipo',
        'Descripción',
        'Ubicación',
        'Estado',
        'Fecha',
        'Prioridad',
        'Comentarios',
        'Reacciones'
      ];

      // Datos del CSV
      const csvData = reportesFiltrados.map(reporte => [
        reporte.id,
        `"${(reporte.usuario?.nombre || '').replace(/"/g, '""')}"`,
        `"${(reporte.tipoProblema?.descripcion || '').replace(/"/g, '""')}"`,
        `"${(reporte.descripcion || '').replace(/"/g, '""')}"`,
        `"${(reporte.ubicacion || '').replace(/"/g, '""')}"`,
        `"${reporte.estado || ''}"`,
        `"${new Date(reporte.fecha_reporte).toLocaleDateString()}"`,
        `"${reporte.prioridad || 'media'}"`,
        reporte.comentarios_count || 0,
        reporte.reacciones_count || 0
      ]);

      // Crear contenido CSV
      const csvContent = [
        headers.join(','),
        ...csvData.map(row => row.join(','))
      ].join('\n');

      // Agregar BOM para soporte de UTF-8 en Excel
      const BOM = '\uFEFF';
      const blob = new Blob([BOM + csvContent], { 
        type: 'text/csv;charset=utf-8;' 
      });

      // Descargar archivo
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `reportes_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      alert(`✅ Exportados ${reportesFiltrados.length} reportes exitosamente`);
    } catch (error) {
      console.error('Error al exportar:', error);
      alert('❌ Error al exportar los datos');
    } finally {
      setExportando(false);
    }
  };

  // ✅ EXPORTAR EXCEL (más avanzado)
  const exportarExcel = async () => {
    alert('🚧 Función de exportar Excel en desarrollo. Por ahora usa CSV.');
  };

  // ✅ EXPORTAR PDF
  const exportarPDF = async () => {
    alert('🚧 Función de exportar PDF en desarrollo. Por ahora usa CSV.');
  };

  // ✅ ESTADÍSTICAS DE EXPORTACIÓN
  const stats = {
    total: reportes.length,
    filtrados: reportesFiltrados.length,
    pendientes: reportesFiltrados.filter(r => r.estado === 'pendiente').length,
    resueltos: reportesFiltrados.filter(r => r.estado === 'resuelto').length
  };

  return (
    <div className="reportes-export-container">
      <div className="export-header">
        <div>
          <h6 className="export-title">📥 Exportar Datos</h6>
          <div className="export-stats">
            <strong>{stats.filtrados}</strong> de <strong>{stats.total}</strong> reportes • 
            <strong>{stats.pendientes}</strong> pendientes • 
            <strong>{stats.resueltos}</strong> resueltos
          </div>
        </div>
        
        <div className="export-buttons">
          <button
            onClick={exportarCSV}
            disabled={exportando || stats.filtrados === 0}
            className={`export-btn csv ${exportando ? 'export-loading' : ''}`}
            title="Exportar como archivo CSV"
          >
            {exportando ? '⏳' : '📄'} CSV
          </button>

          <button
            onClick={exportarExcel}
            disabled={stats.filtrados === 0}
            className="export-btn excel"
            title="Exportar como archivo Excel"
          >
            📊 Excel
          </button>

          <button
            onClick={exportarPDF}
            disabled={stats.filtrados === 0}
            className="export-btn pdf"
            title="Exportar como archivo PDF"
          >
            📋 PDF
          </button>
        </div>
      </div>

      {/* ✅ VISTA PREVIA */}
      <div className="export-preview">
        <strong>Vista previa:</strong> Columnas incluidas → ID, Usuario, Tipo, Descripción, 
        Ubicación, Estado, Fecha, Prioridad, Comentarios, Reacciones
      </div>
    </div>
  );
};

export default ReportesExport;