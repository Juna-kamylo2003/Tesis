import React, { useState } from 'react';
import '../../styles/bitacora/bitacoraExport.css';

const BitacoraExport = ({ acciones = [], accionesFiltradas = [] }) => {
  
  const [exportConfig, setExportConfig] = useState({
    formato: 'csv', // Cambiado de 'excel' a 'csv'
    incluirFiltradas: true,
    incluirDetalles: true,
    incluirEstadisticas: true,
    rango: 'filtradas' // 'todas' | 'filtradas'
  });

  const [exportando, setExportando] = useState(false);

  // ✅ PREPARAR DATOS PARA EXPORTACIÓN
  const prepararDatos = () => {
    const datosBase = exportConfig.rango === 'todas' ? acciones : accionesFiltradas;
    
    return datosBase.map(accion => ({
      'ID': accion.id,
      'Fecha': new Date(accion.fecha).toLocaleDateString('es-ES'),
      'Hora': new Date(accion.fecha).toLocaleTimeString('es-ES'),
      'Usuario': accion.usuario?.nombre || 'Sistema',
      'ID Usuario': accion.usuario?.id || 'N/A',
      'Rol': accion.rol?.nombre || 'N/A',
      'Acción': formatActionName(accion.accion),
      'Entidad': accion.entidad,
      'Descripción': accion.descripcion,
      'IP': accion.ip,
      ...(exportConfig.incluirDetalles && {
        'User Agent': accion.user_agent || 'N/A',
        'ID Sesión': accion.session_id || 'N/A',
        'Info Adicional': accion.info_adicional || 'N/A'
      })
    }));
  };

  // ✅ GENERAR ESTADÍSTICAS PARA EXPORTACIÓN
  const generarEstadisticas = () => {
    const datos = exportConfig.rango === 'todas' ? acciones : accionesFiltradas;
    
    // Estadísticas por acción
    const porAccion = datos.reduce((acc, accion) => {
      acc[accion.accion] = (acc[accion.accion] || 0) + 1;
      return acc;
    }, {});

    // Estadísticas por usuario
    const porUsuario = datos.reduce((acc, accion) => {
      const usuario = accion.usuario?.nombre || 'Sistema';
      acc[usuario] = (acc[usuario] || 0) + 1;
      return acc;
    }, {});

    // Estadísticas por entidad
    const porEntidad = datos.reduce((acc, accion) => {
      acc[accion.entidad] = (acc[accion.entidad] || 0) + 1;
      return acc;
    }, {});

    // Estadísticas por fecha
    const porFecha = datos.reduce((acc, accion) => {
      const fecha = new Date(accion.fecha).toLocaleDateString('es-ES');
      acc[fecha] = (acc[fecha] || 0) + 1;
      return acc;
    }, {});

    return {
      'Resumen General': {
        'Total de registros': datos.length,
        'Período de datos': `${new Date(Math.min(...datos.map(a => new Date(a.fecha)))).toLocaleDateString('es-ES')} - ${new Date(Math.max(...datos.map(a => new Date(a.fecha)))).toLocaleDateString('es-ES')}`,
        'Fecha de exportación': new Date().toLocaleString('es-ES'),
        'Exportado por': 'Administrador'
      },
      'Por Acción': porAccion,
      'Por Usuario': porUsuario,
      'Por Entidad': porEntidad,
      'Por Fecha': porFecha
    };
  };

  // ✅ EXPORTAR A CSV
  const exportarCSV = () => {
    try {
      setExportando(true);
      
      const datos = prepararDatos();
      
      // Crear CSV
      const headers = Object.keys(datos[0] || {});
      const csvContent = [
        headers.join(','),
        ...datos.map(row => 
          headers.map(header => {
            const value = row[header];
            // Escapar comillas y envolver en comillas si contiene comas
            const escapedValue = String(value).replace(/"/g, '""');
            return escapedValue.includes(',') ? `"${escapedValue}"` : escapedValue;
          }).join(',')
        )
      ].join('\n');
      
      // Descargar archivo
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `bitacora_${exportConfig.rango}_${new Date().toISOString().split('T')[0]}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      
      console.log(`✅ [EXPORT] Archivo CSV generado`);
      
    } catch (error) {
      console.error('❌ [EXPORT] Error al exportar CSV:', error);
      alert('Error al generar el archivo CSV');
    } finally {
      setExportando(false);
    }
  };

  // ✅ EXPORTAR A JSON
  const exportarJSON = () => {
    try {
      setExportando(true);
      
      const datosCompletos = {
        metadata: {
          total_registros: exportConfig.rango === 'todas' ? acciones.length : accionesFiltradas.length,
          fecha_exportacion: new Date().toISOString(),
          formato: 'JSON',
          rango: exportConfig.rango,
          incluye_detalles: exportConfig.incluirDetalles,
          incluye_estadisticas: exportConfig.incluirEstadisticas
        },
        datos: prepararDatos(),
        ...(exportConfig.incluirEstadisticas && {
          estadisticas: generarEstadisticas()
        })
      };
      
      const blob = new Blob([JSON.stringify(datosCompletos, null, 2)], 
        { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `bitacora_${exportConfig.rango}_${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);
      
      console.log(`✅ [EXPORT] Archivo JSON generado`);
      
    } catch (error) {
      console.error('❌ [EXPORT] Error al exportar JSON:', error);
      alert('Error al generar el archivo JSON');
    } finally {
      setExportando(false);
    }
  };

  // ✅ EXPORTAR A PDF (BÁSICO)
  const exportarPDF = () => {
    try {
      setExportando(true);
      
      const datos = prepararDatos().slice(0, 1000); // Limitar para PDF
      
      let contenidoHTML = `
        <html>
          <head>
            <title>Bitácora del Sistema</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              table { width: 100%; border-collapse: collapse; margin-top: 20px; }
              th, td { border: 1px solid #ddd; padding: 8px; text-align: left; font-size: 10px; }
              th { background-color: #f2f2f2; font-weight: bold; }
              .header { text-align: center; margin-bottom: 20px; }
              .metadata { background-color: #f8f9fa; padding: 10px; margin-bottom: 20px; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>📋 Bitácora del Sistema</h1>
              <p>Generado el: ${new Date().toLocaleString('es-ES')}</p>
            </div>
            
            <div class="metadata">
              <strong>Información del Reporte:</strong><br>
              - Total de registros: ${datos.length}<br>
              - Rango de datos: ${exportConfig.rango}<br>
              - Incluye detalles: ${exportConfig.incluirDetalles ? 'Sí' : 'No'}<br>
            </div>
            
            <table>
              <thead>
                <tr>
                  ${Object.keys(datos[0] || {}).map(key => `<th>${key}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${datos.map(row => 
                  `<tr>${Object.values(row).map(value => `<td>${value}</td>`).join('')}</tr>`
                ).join('')}
              </tbody>
            </table>
          </body>
        </html>
      `;
      
      // Abrir ventana de impresión
      const ventanaImpresion = window.open('', '_blank');
      ventanaImpresion.document.write(contenidoHTML);
      ventanaImpresion.document.close();
      ventanaImpresion.print();
      
      console.log(`✅ [EXPORT] PDF generado para impresión`);
      
    } catch (error) {
      console.error('❌ [EXPORT] Error al exportar PDF:', error);
      alert('Error al generar el PDF');
    } finally {
      setExportando(false);
    }
  };

  // ✅ EJECUTAR EXPORTACIÓN
  const ejecutarExportacion = () => {
    switch (exportConfig.formato) {
      case 'csv':
        exportarCSV();
        break;
      case 'json':
        exportarJSON();
        break;
      case 'pdf':
        exportarPDF();
        break;
      default:
        alert('Formato no soportado');
    }
  };

  return (
    <div className="bitacora-export-container">
      
      {/* ✅ HEADER */}
      <div className="export-header">
        <h6>📤 Exportar Bitácora</h6>
        <span className="export-subtitle">
          Configurar y descargar registros de bitácora
        </span>
      </div>

      {/* ✅ CONFIGURACIÓN DE EXPORTACIÓN */}
      <div className="export-config">
        
        {/* Selección de formato */}
        <div className="config-group">
          <label>📄 Formato de archivo</label>
          <div className="formato-opciones">
            <button 
              className={`formato-btn ${exportConfig.formato === 'csv' ? 'active' : ''}`}
              onClick={() => setExportConfig(prev => ({ ...prev, formato: 'csv' }))}
            >
              📋 CSV (.csv)
            </button>
            <button 
              className={`formato-btn ${exportConfig.formato === 'json' ? 'active' : ''}`}
              onClick={() => setExportConfig(prev => ({ ...prev, formato: 'json' }))}
            >
              📄 JSON (.json)
            </button>
            <button 
              className={`formato-btn ${exportConfig.formato === 'pdf' ? 'active' : ''}`}
              onClick={() => setExportConfig(prev => ({ ...prev, formato: 'pdf' }))}
            >
              📕 PDF (.pdf)
            </button>
            <button 
              className="formato-btn disabled"
              disabled
              title="Excel requiere instalación adicional"
            >
              📊 Excel (próximamente)
            </button>
          </div>
        </div>

        {/* Selección de rango */}
        <div className="config-group">
          <label>🎯 Rango de datos</label>
          <div className="rango-opciones">
            <label className="radio-label">
              <input
                type="radio"
                name="rango"
                value="filtradas"
                checked={exportConfig.rango === 'filtradas'}
                onChange={(e) => setExportConfig(prev => ({ ...prev, rango: e.target.value }))}
              />
              <span>Solo datos filtrados ({accionesFiltradas.length} registros)</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="rango"
                value="todas"
                checked={exportConfig.rango === 'todas'}
                onChange={(e) => setExportConfig(prev => ({ ...prev, rango: e.target.value }))}
              />
              <span>Todos los datos ({acciones.length} registros)</span>
            </label>
          </div>
        </div>

        {/* Opciones adicionales */}
        <div className="config-group">
          <label>⚙️ Opciones adicionales</label>
          <div className="opciones-adicionales">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={exportConfig.incluirDetalles}
                onChange={(e) => setExportConfig(prev => ({ 
                  ...prev, 
                  incluirDetalles: e.target.checked 
                }))}
              />
              <span>Incluir detalles técnicos (User Agent, ID Sesión, etc.)</span>
            </label>
            
            {exportConfig.formato !== 'pdf' && (
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={exportConfig.incluirEstadisticas}
                  onChange={(e) => setExportConfig(prev => ({ 
                    ...prev, 
                    incluirEstadisticas: e.target.checked 
                  }))}
                />
                <span>Incluir estadísticas detalladas (JSON)</span>
              </label>
            )}
          </div>
        </div>

      </div>

      {/* ✅ PREVIEW DE DATOS */}
      <div className="export-preview">
        <h6>👁️ Vista previa de datos</h6>
        <div className="preview-stats">
          <span className="stat">
            📊 Registros a exportar: <strong>
              {exportConfig.rango === 'todas' ? acciones.length : accionesFiltradas.length}
            </strong>
          </span>
          <span className="stat">
            📄 Formato: <strong>{exportConfig.formato.toUpperCase()}</strong>
          </span>
          <span className="stat">
            🔧 Detalles técnicos: <strong>{exportConfig.incluirDetalles ? 'Sí' : 'No'}</strong>
          </span>
          {exportConfig.formato === 'json' && (
            <span className="stat">
              📈 Estadísticas: <strong>{exportConfig.incluirEstadisticas ? 'Sí' : 'No'}</strong>
            </span>
          )}
        </div>
      </div>

      {/* ✅ BOTÓN DE EXPORTACIÓN */}
      <div className="export-actions">
        <button 
          onClick={ejecutarExportacion}
          disabled={exportando || (exportConfig.rango === 'filtradas' && accionesFiltradas.length === 0)}
          className="btn-exportar"
        >
          {exportando ? (
            <>🔄 Generando archivo...</>
          ) : (
            <>📤 Exportar {exportConfig.formato.toUpperCase()}</>
          )}
        </button>
        
        {exportConfig.rango === 'filtradas' && accionesFiltradas.length === 0 && (
          <div className="export-warning">
            ⚠️ No hay datos filtrados para exportar
          </div>
        )}

        {/* Nota sobre Excel */}
        <div className="export-note">
          💡 <strong>Nota:</strong> Para habilitar exportación a Excel, ejecuta: <code>npm install xlsx</code>
        </div>
      </div>

    </div>
  );
};

// ✅ FUNCIÓN AUXILIAR
const formatActionName = (accion) => {
  return accion
    .replace(/_/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
};

export default BitacoraExport;