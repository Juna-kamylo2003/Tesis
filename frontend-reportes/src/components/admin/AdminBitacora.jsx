import React, { useState, useEffect, useCallback } from 'react';
import BitacoraStats from './bitacora/BitacoraStats';
import BitacoraFiltros from './bitacora/BitacoraFiltros';
import BitacoraTable from './bitacora/BitacoraTable';
import BitacoraModal from './bitacora/BitacoraModal';
import BitacoraExport from './bitacora/BitacoraExport';
import { getBitacora } from '../../services/bitacoraService';
import '../styles/adminBitacora.css';

const AdminBitacora = () => {
  // ✅ ESTADOS PRINCIPALES
  const [acciones, setAcciones] = useState([]);
  const [accionesFiltradas, setAccionesFiltradas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // ✅ ESTADOS DE MODAL Y UI
  const [modalVisible, setModalVisible] = useState(false);
  const [accionSeleccionada, setAccionSeleccionada] = useState(null);
  const [vistaActual, setVistaActual] = useState('tabla'); // 'tabla' | 'estadisticas' | 'exportar'
  
  // ✅ CARGAR DATOS INICIAL
  useEffect(() => {
    cargarBitacora();
  }, []);

  // ✅ FUNCIÓN PARA CARGAR BITÁCORA (USANDO SERVICIO - CORREGIDA)
  const cargarBitacora = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('🔄 [BITÁCORA] Cargando registros...');
      
      // ✅ USAR EL SERVICIO EN LUGAR DE FETCH DIRECTO
      const data = await getBitacora();
      
      console.log('📦 [BITÁCORA] Respuesta del servicio:', data);
      
      // ✅ VALIDAR LA ESTRUCTURA DE DATOS (CORREGIDA)
      let registros = [];
      
      if (Array.isArray(data)) {
        // Si data es directamente un array
        registros = data;
        console.log(`✅ [BITÁCORA] ${registros.length} registros cargados (array directo)`);
      } else if (data && typeof data === 'object') {
        // Si data es un objeto, buscar la propiedad que contiene el array
        if (data.success && Array.isArray(data.data)) {
          // Estructura: { success: true, data: [...] }
          registros = data.data;
          console.log(`✅ [BITÁCORA] ${registros.length} registros cargados (success/data)`);
        } else if (Array.isArray(data.data)) {
          // Estructura: { data: [...] }
          registros = data.data;
          console.log(`✅ [BITÁCORA] ${registros.length} registros cargados (data)`);
        } else if (Array.isArray(data.registros)) {
          // Estructura: { registros: [...] }
          registros = data.registros;
          console.log(`✅ [BITÁCORA] ${registros.length} registros cargados (registros)`);
        } else {
          console.warn('⚠️ [BITÁCORA] Estructura de respuesta inesperada:', data);
          registros = [];
        }
      } else {
        console.warn('⚠️ [BITÁCORA] Respuesta no válida:', data);
        registros = [];
      }
      
      // ✅ ESTABLECER LOS DATOS
      setAcciones(registros);
      setAccionesFiltradas(registros);
      
    } catch (error) {
      console.error('❌ [BITÁCORA] Error al cargar:', error);
      setError(error.message || 'Error al cargar la bitácora');
      setAcciones([]);
      setAccionesFiltradas([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ MANEJAR CAMBIOS EN FILTROS
  const handleFiltrosChange = useCallback((accionesFiltradas) => {
    setAccionesFiltradas(accionesFiltradas);
  }, []);

  // ✅ MANEJAR VER DETALLES
  const handleVerDetalles = useCallback((accion) => {
    console.log('👁️ [BITÁCORA] Abriendo detalles:', accion.id);
    setAccionSeleccionada(accion);
    setModalVisible(true);
  }, []);

  // ✅ CERRAR MODAL
  const handleCerrarModal = useCallback(() => {
    setModalVisible(false);
    setAccionSeleccionada(null);
  }, []);

  // ✅ RECARGAR DATOS
  const handleRecargar = () => {
    cargarBitacora();
  };

  // ✅ ESTADO DE CARGA
  if (loading) {
    return (
      <div className="admin-bitacora-container">
        <div className="bitacora-loading">
          <div className="loading-spinner">🔄</div>
          <h3>Cargando bitácora del sistema...</h3>
          <p>Obteniendo registros de actividades</p>
        </div>
      </div>
    );
  }

  // ✅ ESTADO DE ERROR
  if (error) {
    return (
      <div className="admin-bitacora-container">
        <div className="bitacora-error">
          <div className="error-icon">❌</div>
          <h3>Error al cargar bitácora</h3>
          <p>{error}</p>
          <button onClick={handleRecargar} className="btn-retry">
            🔄 Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-bitacora-container">
      
      {/* ✅ HEADER PRINCIPAL */}
      <div className="bitacora-header">
        <div className="header-info">
          <h2>📋 Bitácora del Sistema</h2>
          <p className="header-description">
            Registro completo de actividades y acciones del sistema
          </p>
        </div>
        <div className="header-actions">
          <button 
            onClick={handleRecargar}
            className="btn-recargar"
            title="Recargar datos"
          >
            🔄 Recargar
          </button>
        </div>
      </div>

      {/* ✅ NAVEGACIÓN DE VISTAS */}
      <div className="bitacora-navigation">
        <button
          onClick={() => setVistaActual('tabla')}
          className={`nav-btn ${vistaActual === 'tabla' ? 'active' : ''}`}
        >
          📋 Registros
        </button>
        <button
          onClick={() => setVistaActual('estadisticas')}
          className={`nav-btn ${vistaActual === 'estadisticas' ? 'active' : ''}`}
        >
          📊 Estadísticas
        </button>
        <button
          onClick={() => setVistaActual('exportar')}
          className={`nav-btn ${vistaActual === 'exportar' ? 'active' : ''}`}
        >
          📤 Exportar
        </button>
      </div>

      {/* ✅ CONTENIDO PRINCIPAL */}
      <div className="bitacora-content">
        
        {/* Vista de tabla (principal) */}
        {vistaActual === 'tabla' && (
          <>
            {/* Estadísticas rápidas */}
            <div className="bitacora-section">
              <BitacoraStats 
                acciones={acciones}
                accionesFiltradas={accionesFiltradas}
              />
            </div>

            {/* Filtros */}
            <div className="bitacora-section">
              <BitacoraFiltros 
                acciones={acciones}
                onFiltrosChange={handleFiltrosChange}
              />
            </div>

            {/* Tabla de registros */}
            <div className="bitacora-section">
              <BitacoraTable 
                acciones={accionesFiltradas}
                onVerDetalles={handleVerDetalles}
                loading={loading}
              />
            </div>
          </>
        )}

        {/* Vista de estadísticas */}
        {vistaActual === 'estadisticas' && (
          <div className="bitacora-section">
            <BitacoraStats 
              acciones={acciones}
              accionesFiltradas={accionesFiltradas}
              vistaCompleta={true}
            />
          </div>
        )}

        {/* Vista de exportación */}
        {vistaActual === 'exportar' && (
          <div className="bitacora-section">
            <BitacoraExport 
              acciones={acciones}
              accionesFiltradas={accionesFiltradas}
            />
          </div>
        )}

      </div>

      {/* ✅ MODAL DE DETALLES */}
      <BitacoraModal 
        accion={accionSeleccionada}
        visible={modalVisible}
        onClose={handleCerrarModal}
      />

    </div>
  );
};

export default AdminBitacora;