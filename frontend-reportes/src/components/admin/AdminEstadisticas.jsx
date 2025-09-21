import React, { useEffect, useState } from 'react';
import {
  getEstadisticasGenerales,
  getEstadisticasPorTipo,
  getEstadisticasPorUsuario,
  getEstadisticasPorUbicacion,
  getEstadisticasPorFecha,
  getTopUsuarios,
  getEstadisticasPorHora,
  getEstadisticasTipoYFecha,
  getEstadisticasUsuarioYTipo,
  getPromedioReportes,
  getReportesMasComentarios,
  getReportesMasReacciones,
  getUsuariosMasActivos,
  getMapaCalor
} from '../../services/estadisticaEnVivoService';
import '../styles/AdminEstadisticas.css';
import EstadisticaGeneral from './estadisticas/EstadisticaGeneral';
import EstadisticaPorTipo from './estadisticas/EstadisticaPorTipo';
import EstadisticaPorUsuario from './estadisticas/EstadisticaPorUsuario';
import EstadisticaPorUbicacion from './estadisticas/EstadisticaPorUbicacion';
import EstadisticaPorFecha from './estadisticas/EstadisticaPorFecha';
import EstadisticaPorHora from './estadisticas/EstadisticaPorHora';
import EstadisticaTipoYFecha from './estadisticas/EstadisticaTipoYFecha';
import EstadisticaUsuarioYTipo from './estadisticas/EstadisticaUsuarioYTipo';
import EstadisticaPromedioReportes from './estadisticas/EstadisticaPromedioReportes';
import EstadisticaMasComentarios from './estadisticas/EstadisticaMasComentarios';
import EstadisticaMasReacciones from './estadisticas/EstadisticaMasReacciones';
import EstadisticaUsuariosMasActivos from './estadisticas/EstadisticaUsuariosMasActivos';
import EstadisticaTopUsuarios from './estadisticas/EstadisticaTopUsuarios';
// ✅ Importa el nuevo mapa de calor
import DashboardMapa from './dashboard/DashboardMapa';

import '../styles/estadisticas.css';

const AdminEstadisticas = () => {
  // Estados
  const [generales, setGenerales] = useState(null);
  const [porTipo, setPorTipo] = useState([]);
  const [porUsuario, setPorUsuario] = useState([]);
  const [porUbicacion, setPorUbicacion] = useState([]);
  const [porFecha, setPorFecha] = useState([]);
  const [topUsuarios, setTopUsuarios] = useState([]);
  const [porHora, setPorHora] = useState([]);
  const [tipoYFecha, setTipoYFecha] = useState([]);
  const [usuarioYTipo, setUsuarioYTipo] = useState([]);
  const [promedioReportes, setPromedioReportes] = useState(null);
  const [reportesMasComentarios, setReportesMasComentarios] = useState([]);
  const [reportesMasReacciones, setReportesMasReacciones] = useState([]);
  const [usuariosMasActivos, setUsuariosMasActivos] = useState([]);
  const [mapaCalor, setMapaCalor] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seccionActiva, setSeccionActiva] = useState('general');
  const [filtros, setFiltros] = useState({
    fechaInicio: '',
    fechaFin: '',
    ubicacion: '',
    agrupacion: 'dia'
  });

  const cargarDatos = async () => {
    setLoading(true);
    try {
      const [
        gen, tipo, usuario, ubicacion, fecha, top,
        hora, tipoFecha, usuTipo, promedio, masComentarios,
        masReacciones, masActivos, calor
      ] = await Promise.all([
        getEstadisticasGenerales(),
        getEstadisticasPorTipo(),
        getEstadisticasPorUsuario(),
        getEstadisticasPorUbicacion(),
        getEstadisticasPorFecha(filtros),
        getTopUsuarios(),
        getEstadisticasPorHora(),
        getEstadisticasTipoYFecha(filtros),
        getEstadisticasUsuarioYTipo(),
        getPromedioReportes(),
        getReportesMasComentarios(),
        getReportesMasReacciones(),
        getUsuariosMasActivos(),
        getMapaCalor()
      ]);
      setGenerales(gen);
      setPorTipo(tipo);
      setPorUsuario(usuario);
      setPorUbicacion(ubicacion.slice(0, 10));
      setPorFecha(fecha);
      setTopUsuarios(top);
      setPorHora(hora);
      setTipoYFecha(tipoFecha);
      setUsuarioYTipo(usuTipo);
      setPromedioReportes(promedio);
      setReportesMasComentarios(masComentarios);
      setReportesMasReacciones(masReacciones);
      setUsuariosMasActivos(masActivos);
      setMapaCalor(calor);
    } catch (error) {
      console.error('Error al cargar estadísticas:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    cargarDatos();
    // eslint-disable-next-line
  }, []);

  const aplicarFiltros = () => {
    cargarDatos();
  };

  // Renderiza cada sección usando los componentes segmentados
  const renderSeccion = () => {
    switch(seccionActiva) {
      case 'general':
        return (
          <div className="estadisticas-tarjetas">
            <EstadisticaGeneral generales={generales} promedioReportes={promedioReportes} />
            <EstadisticaPorTipo porTipo={porTipo} />
            <EstadisticaPorFecha porFecha={porFecha} />
            <EstadisticaPromedioReportes promedioReportes={promedioReportes} />
          </div>
        );
      case 'tiempo':
        return (
          <div className="estadisticas-tarjetas">
            <EstadisticaPorHora porHora={porHora} />
            <EstadisticaPorFecha porFecha={porFecha} />
            <EstadisticaTipoYFecha tipoYFecha={tipoYFecha} />
          </div>
        );
      case 'ubicacion':
        return (
          <div className="estadisticas-tarjetas">
            <EstadisticaPorUbicacion porUbicacion={porUbicacion} />
            {/* ✅ Aquí va el mapa de calor */}
            <DashboardMapa mapaCalor={mapaCalor} />
          </div>
        );
      case 'usuarios':
        return (
          <div className="estadisticas-tarjetas">
            <EstadisticaPorUsuario porUsuario={porUsuario} />
            <EstadisticaTopUsuarios topUsuarios={topUsuarios} />
            <EstadisticaUsuarioYTipo usuarioYTipo={usuarioYTipo} />
          </div>
        );
      case 'engagement':
        return (
          <div className="estadisticas-tarjetas">
            <EstadisticaUsuariosMasActivos usuariosMasActivos={usuariosMasActivos} />
            <EstadisticaMasComentarios reportesMasComentarios={reportesMasComentarios} />
            <EstadisticaMasReacciones reportesMasReacciones={reportesMasReacciones} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="estadisticas-panel">
      <div className="estadisticas-header">
        <h4>📊 Panel de Estadísticas Avanzado</h4>
        <p>Análisis completo de reportes, usuarios y engagement</p>
      </div>
      {/* Filtros */}
      <div className="estadisticas-filtros">
        <input
          type="date"
          value={filtros.fechaInicio}
          onChange={(e) => setFiltros({...filtros, fechaInicio: e.target.value})}
          placeholder="Fecha inicio"
        />
        <input
          type="date"
          value={filtros.fechaFin}
          onChange={(e) => setFiltros({...filtros, fechaFin: e.target.value})}
          placeholder="Fecha fin"
        />
        <input
          type="text"
          value={filtros.ubicacion}
          onChange={(e) => setFiltros({...filtros, ubicacion: e.target.value})}
          placeholder="Filtrar por ubicación"
        />
        <select
          value={filtros.agrupacion}
          onChange={(e) => setFiltros({...filtros, agrupacion: e.target.value})}
        >
          <option value="dia">Por día</option>
          <option value="semana">Por semana</option>
          <option value="mes">Por mes</option>
        </select>
        <button onClick={aplicarFiltros}>
          🔍 Aplicar Filtros
        </button>
      </div>
      {/* Navegación por secciones */}
      <div className="estadisticas-navegacion">
        <button 
          className={seccionActiva === 'general' ? 'activo' : ''} 
          onClick={() => setSeccionActiva('general')}
        >
          📈 General
        </button>
        <button 
          className={seccionActiva === 'tiempo' ? 'activo' : ''} 
          onClick={() => setSeccionActiva('tiempo')}
        >
          🕐 Tiempo
        </button>
        <button 
          className={seccionActiva === 'ubicacion' ? 'activo' : ''} 
          onClick={() => setSeccionActiva('ubicacion')}
        >
          📍 Ubicación
        </button>
        <button 
          className={seccionActiva === 'usuarios' ? 'activo' : ''} 
          onClick={() => setSeccionActiva('usuarios')}
        >
          👤 Usuarios
        </button>
        <button 
          className={seccionActiva === 'engagement' ? 'activo' : ''} 
          onClick={() => setSeccionActiva('engagement')}
        >
          ❤️ Engagement
        </button>
      </div>
      {loading ? (
        <div className="loading-container">
          <p>⏳ Cargando estadísticas...</p>
        </div>
      ) : (
        renderSeccion()
      )}
    </div>
  );
};

export default AdminEstadisticas;