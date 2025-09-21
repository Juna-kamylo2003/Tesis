import React, { useEffect, useState, useCallback } from 'react';
import { getReportes } from '../../services/reporteService';
import axios from 'axios';

// ✅ IMPORTAR COMPONENTES MODULARES
import ReportesStats from './reportes/ReportesStats';
import ReportesFiltros from './reportes/ReportesFiltros';
import ReportesTable from './reportes/ReportesTable';
import ReportesModal from './reportes/ReportesModal';
import ReportesExport from './reportes/ReportesExport';
import ErrorBoundary from '../common/ErrorBoundary';

// ✅ IMPORTAR ESTILOS
import '../styles/adminReportes.css';

const AdminReportes = () => {
  // ✅ ESTADOS PRINCIPALES
  const [reportes, setReportes] = useState([]);
  const [reportesFiltrados, setReportesFiltrados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // ✅ ESTADOS DEL MODAL
  const [modalVisible, setModalVisible] = useState(false);
  const [reporteSeleccionado, setReporteSeleccionado] = useState(null);

  // ✅ FUNCIÓN PARA CARGAR REPORTES
  const cargarReportes = async () => {
    try {
      setLoading(true);
      setError('');
      
      const data = await getReportes();
      
      if (Array.isArray(data)) {
        // Procesamiento mínimo pero seguro
        const reportesSimples = data.map((r, index) => ({
          id: r.id || index,
          descripcion: r.descripcion || 'Sin descripción',
          ubicacion: r.ubicacion || 'Sin ubicación',
          estado: r.estado || 'pendiente',
          foto: r.foto || null,
          fecha_reporte: r.fecha_reporte || new Date().toISOString(),
          prioridad: r.prioridad || 'media',
          comentarios_count: r.comentarios_count || 0,
          reacciones_count: r.reacciones_count || 0,
          coordenadas: r.coordenadas || null,
          usuario: {
            id: r.usuario?.id || null,
            nombre: r.usuario?.nombre || 'Usuario desconocido'
          },
          tipoProblema: {
            descripcion: r.tipoProblema?.descripcion || 'Sin tipo'
          }
        }));
        
        setReportes(reportesSimples);
        setReportesFiltrados(reportesSimples);
        console.log(`✅ ${reportesSimples.length} reportes cargados`);
      } else {
        setError('Formato de datos inválido');
      }
    } catch (err) {
      console.error('❌ Error:', err);
      setError('Error al cargar reportes');
    } finally {
      setLoading(false);
    }
  };

  // ✅ CARGAR AL MONTAR COMPONENTE
  useEffect(() => {
    cargarReportes();
  }, []);

  // ✅ HANDLERS PARA ACCIONES
  const handleVerDetalles = (reporte) => {
    setReporteSeleccionado(reporte);
    setModalVisible(true);
  };

  const handleCerrarModal = () => {
    setModalVisible(false);
    setReporteSeleccionado(null);
  };

  const handleCambiarEstado = async (id, nuevoEstado) => {
    try {
      await axios.put(`http://localhost:3000/api/reportes/${id}`, { 
        estado: nuevoEstado 
      });
      
      await cargarReportes();
      
      if (reporteSeleccionado && reporteSeleccionado.id === id) {
        const reporteActualizado = reportes.find(r => r.id === id);
        if (reporteActualizado) {
          setReporteSeleccionado({
            ...reporteActualizado,
            estado: nuevoEstado
          });
        }
      }

      alert(`✅ Estado cambiado a: ${nuevoEstado.replace('_', ' ').toUpperCase()}`);
    } catch (error) {
      console.error('Error al cambiar estado:', error);
      alert('❌ Error al cambiar el estado del reporte');
    }
  };

  const handleEliminar = async (id, descripcion) => {
    const confirmacion = window.confirm(
      `¿Estás seguro de eliminar el reporte #${id}?\n\n` +
      `"${descripcion.substring(0, 80)}${descripcion.length > 80 ? '...' : ''}"\n\n` +
      'Esta acción no se puede deshacer.'
    );
    
    if (!confirmacion) return;
    
    try {
      await axios.delete(`http://localhost:3000/api/reportes/${id}`);
      await cargarReportes();
      
      if (reporteSeleccionado && reporteSeleccionado.id === id) {
        handleCerrarModal();
      }
      
      alert('✅ Reporte eliminado exitosamente');
    } catch (error) {
      console.error('Error al eliminar:', error);
      alert('❌ Error al eliminar el reporte');
    }
  };

  // ✅ MANEJAR CAMBIOS DE FILTROS - ESTABLE CON useCallback
  const handleFiltrosChange = useCallback((reportesFiltradosNuevos) => {
    console.log(`📊 [ADMIN] Recibidos ${reportesFiltradosNuevos.length} reportes filtrados`);
    setReportesFiltrados(reportesFiltradosNuevos);
  }, []); // ✅ SIN DEPENDENCIAS - FUNCIÓN ESTABLE

  // ✅ RENDER PRINCIPAL
  return (
    <div className="admin-reportes-container">
      
      {/* ✅ HEADER CON TÍTULO */}
      <div className="reportes-header">
        <div className="header-info">
          <h4>📋 Gestión de Reportes</h4>
          <p>Administra y monitorea todos los reportes del sistema</p>
        </div>
      </div>

      {/* ✅ ESTADÍSTICAS */}
      <ErrorBoundary>
        <ReportesStats 
          reportes={reportes} 
          reportesFiltrados={reportesFiltrados} 
        />
      </ErrorBoundary>

      {/* ✅ EXPORTACIÓN */}
      <ErrorBoundary>
        <ReportesExport 
          reportes={reportes}
          reportesFiltrados={reportesFiltrados}
        />
      </ErrorBoundary>

      {/* ✅ FILTROS CON ERROR BOUNDARY */}
      <ErrorBoundary>
        <ReportesFiltros 
          reportes={reportes}
          onFiltrosChange={handleFiltrosChange}
        />
      </ErrorBoundary>

      {/* ✅ CONTENIDO PRINCIPAL */}
      {loading ? (
        <div className="loading-container">
          <div className="loading-content">
            <div className="loading-spinner">🔄</div>
            <h3>Cargando reportes...</h3>
            <p>Por favor espera mientras se cargan los datos</p>
          </div>
        </div>
      ) : error ? (
        <div className="error-container">
          <div className="error-content">
            <div className="error-icon">❌</div>
            <h3>Error al cargar los datos</h3>
            <p>{error}</p>
            <button 
              onClick={cargarReportes}
              className="btn-retry"
            >
              🔄 Reintentar
            </button>
          </div>
        </div>
      ) : reportes.length === 0 ? (
        <div className="empty-container">
          <div className="empty-content">
            <div className="empty-icon">📭</div>
            <h3>No hay reportes</h3>
            <p>No se han encontrado reportes en el sistema</p>
          </div>
        </div>
      ) : (
        /* ✅ TABLA CON ERROR BOUNDARY */
        <ErrorBoundary>
          <ReportesTable 
            reportes={reportesFiltrados}
            onVerDetalles={handleVerDetalles}
            onCambiarEstado={handleCambiarEstado}
            onEliminar={handleEliminar}
            loading={loading}
          />
        </ErrorBoundary>
      )}

      {/* ✅ INFORMACIÓN DE RESULTADOS */}
      {!loading && !error && reportes.length > 0 && (
        <div className="resultados-info">
          <div className="resultados-stats">
            <span className="stat-item">
              📊 <strong>{reportesFiltrados.length}</strong> de <strong>{reportes.length}</strong> reportes
            </span>
            <span className="stat-item">
              ⏳ <strong>{reportesFiltrados.filter(r => r.estado === 'pendiente').length}</strong> pendientes
            </span>
            <span className="stat-item">
              ✅ <strong>{reportesFiltrados.filter(r => r.estado === 'resuelto').length}</strong> resueltos
            </span>
          </div>
        </div>
      )}

      {/* ✅ MODAL */}
      <ErrorBoundary>
        <ReportesModal 
          reporte={reporteSeleccionado}
          visible={modalVisible}
          onClose={handleCerrarModal}
          onCambiarEstado={handleCambiarEstado}
        />
      </ErrorBoundary>
    </div>
  );
};

export default AdminReportes;