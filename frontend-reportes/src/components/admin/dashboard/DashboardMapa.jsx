import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';
import L from 'leaflet';
import { getMapaCalor } from '../../../services/estadisticaEnVivoService';
import '../../styles/estadisticas/mapaCalor/dashboardMapa.css';

// Configuración de colores por estado - CORREGIDOS
const COLORES_ESTADO = {
  pendiente: {
    gradient: {
      0.1: '#fff7ed',
      0.3: '#fed7aa', 
      0.5: '#fb923c',
      0.7: '#f97316',
      0.85: '#ea580c',
      1.0: '#c2410c'
    },
    color: '#f56500'
  },
  en_proceso: { // ← CORREGIDO
    gradient: {
      0.1: '#eff6ff',
      0.3: '#bfdbfe',
      0.5: '#60a5fa', 
      0.7: '#3b82f6',
      0.85: '#2563eb',
      1.0: '#1d4ed8'
    },
    color: '#3182ce'
  },
  resuelto: { // ← CORREGIDO
    gradient: {
      0.1: '#f0fff4',
      0.3: '#bbf7d0',
      0.5: '#68d391',
      0.7: '#48bb78',
      0.85: '#38a169',
      1.0: '#2f855a'
    },
    color: '#38a169'
  },
  mixto: {
    gradient: {
      0.1: '#fffde7',
      0.3: '#ffe082',
      0.5: '#ff9800',
      0.7: '#ff5722',
      0.85: '#f44336',
      1.0: '#b71c1c'
    },
    color: '#ff6b35'
  }
};

const HeatLayer = ({ puntos, estadosFiltro }) => {
  const map = useMap();
  
  useEffect(() => {
    if (!puntos || !puntos.length) return;
    
    // Limpiar capas anteriores
    map.eachLayer(layer => {
      if (layer.options && layer.options.radius) {
        map.removeLayer(layer);
      }
    });

    // Determinar qué gradiente usar
    let gradientConfig;
    if (estadosFiltro.length === 1) {
      // Solo un estado seleccionado
      const estado = estadosFiltro[0];
      gradientConfig = COLORES_ESTADO[estado]?.gradient || COLORES_ESTADO.mixto.gradient;
    } else {
      // Múltiples estados o todos
      gradientConfig = COLORES_ESTADO.mixto.gradient;
    }

    // Crear capa de calor
    const heatData = puntos.map(p => [
      parseFloat(p.latitud), 
      parseFloat(p.longitud), 
      parseInt(p.total) || 1
    ]);

    const heat = L.heatLayer(heatData, {
      radius: 35,
      blur: 12,
      maxZoom: 17,
      gradient: gradientConfig
    }).addTo(map);

    return () => {
      if (map.hasLayer(heat)) {
        map.removeLayer(heat);
      }
    };
  }, [puntos, estadosFiltro, map]);

  return null;
};

const DashboardMapa = () => {
  const [datosOriginales, setDatosOriginales] = useState([]);
  const [datosFiltrados, setDatosFiltrados] = useState([]);
  const [estadosFiltro, setEstadosFiltro] = useState(['pendiente', 'en_proceso', 'resuelto']); // ← CORREGIDO
  const [loading, setLoading] = useState(true);

  const center = [3.45, -76.53];

  // Cargar datos iniciales
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setLoading(true);
        const datos = await getMapaCalor();
        setDatosOriginales(datos);
        console.log('Datos del mapa:', datos);
      } catch (error) {
        console.error('Error al cargar mapa de calor:', error);
      } finally {
        setLoading(false);
      }
    };
    
    cargarDatos();
  }, []);

  // Filtrar datos cuando cambian los filtros
  useEffect(() => {
    if (estadosFiltro.length === 0) {
      setDatosFiltrados([]);
    } else {
      const filtrados = datosOriginales.filter(punto => 
        estadosFiltro.includes(punto.estado)
      );
      setDatosFiltrados(filtrados);
    }
  }, [datosOriginales, estadosFiltro]);

  // Manejar cambio de filtros
  const handleFiltroChange = (estado, checked) => {
    if (checked) {
      setEstadosFiltro(prev => [...prev, estado]);
    } else {
      setEstadosFiltro(prev => prev.filter(e => e !== estado));
    }
  };

  // Seleccionar todos los estados
  const seleccionarTodos = () => {
    setEstadosFiltro(['pendiente', 'en_proceso', 'resuelto']); // ← CORREGIDO
  };

  // Limpiar filtros
  const limpiarFiltros = () => {
    setEstadosFiltro([]);
  };

  // Opciones de estado - CORREGIDAS
  const opcionesEstado = [
    { id: 'pendiente', label: 'Pendientes', color: '#f56500' },
    { id: 'en_proceso', label: 'En Proceso', color: '#3182ce' }, // ← CORREGIDO
    { id: 'resuelto', label: 'Resueltos', color: '#38a169' } // ← CORREGIDO
  ];

  if (loading) {
    return (
      <div className="dashboard-mapa-container">
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <div>Cargando mapa de calor...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-mapa-container">
      {/* Header con controles */}
      <div className="mapa-header">
        <h3 className="mapa-titulo">
          🗺️ Mapa de Calor de Reportes
        </h3>
        
        <div className="filtros-container">
          <div className="filtro-grupo">
            <span className="filtro-label">Filtrar por estado:</span>
            
            {opcionesEstado.map(opcion => (
              <label 
                key={opcion.id}
                className={`filtro-checkbox ${opcion.id.replace('_', '-')}`} // ← Ajuste para CSS
              >
                <input
                  type="checkbox"
                  checked={estadosFiltro.includes(opcion.id)}
                  onChange={(e) => handleFiltroChange(opcion.id, e.target.checked)}
                />
                <span className="checkbox-custom"></span>
                <span className="filtro-text">{opcion.label}</span>
              </label>
            ))}
          </div>
          
          <button 
            className="btn-limpiar-filtros"
            onClick={seleccionarTodos}
            disabled={estadosFiltro.length === 3}
          >
            ✓ Todos
          </button>
          
          <button 
            className="btn-limpiar-filtros"
            onClick={limpiarFiltros}
            disabled={estadosFiltro.length === 0}
          >
            ✕ Limpiar
          </button>
        </div>
      </div>

      {/* Info de filtros activos */}
      <div className="filtros-info">
        <div className="filtros-activos">
          <span>Estados activos:</span>
          {estadosFiltro.length === 0 ? (
            <span style={{ color: '#e53e3e' }}>Ninguno</span>
          ) : (
            estadosFiltro.map(estado => {
              const opcion = opcionesEstado.find(o => o.id === estado);
              return (
                <span 
                  key={estado}
                  className={`badge-filtro ${estado.replace('_', '-')}`}
                >
                  {opcion?.label}
                </span>
              );
            })
          )}
        </div>
        <div className="total-puntos">
          Puntos mostrados: {datosFiltrados.length}
        </div>
      </div>

      {/* Mapa */}
      <div className="mapa-wrapper">
        <MapContainer
          center={center}
          zoom={13}
          style={{ width: '100%', height: '100%' }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <HeatLayer 
            puntos={datosFiltrados} 
            estadosFiltro={estadosFiltro}
          />
        </MapContainer>
      </div>
    </div>
  );
};

export default DashboardMapa;