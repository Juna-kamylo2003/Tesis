import React, { useEffect, useState } from 'react';
import { getReportesPorUsuario } from '../services/reporteService';
import ReporteCard from './ReporteCard';
import axios from 'axios';
import './styles/perfilUsuario.css';

const PerfilUsuario = ({ usuario, onVolver, onNuevoReporte }) => {
  const [reportes, setReportes] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ CARGAR REPORTES
  useEffect(() => {
    const cargarReportes = async () => {
      if (!usuario || !usuario.id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await getReportesPorUsuario(usuario.id);
        const reportesArray = Array.isArray(data) ? data : [];
        setReportes(reportesArray);
        
      } catch (error) {
        console.error('Error al cargar reportes:', error);
        setReportes([]);
      } finally {
        setLoading(false);
      }
    };

    cargarReportes();
  }, [usuario]);

  // ✅ FUNCIÓN PARA ELIMINAR REPORTE
  const handleEliminarReporte = async (reporteId) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este reporte?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      
      await axios.delete(`http://localhost:3000/api/reportes/${reporteId}`, {
        headers: { 
          Authorization: `Bearer ${token}` 
        }
      });
      
      const nuevosReportes = reportes.filter(r => r.id !== reporteId);
      setReportes(nuevosReportes);
      
    } catch (error) {
      console.error('Error al eliminar reporte:', error);
      alert('Error al eliminar el reporte');
    }
  };

  // ✅ OBTENER INICIALES PARA AVATAR
  const getIniciales = (nombre) => {
    if (!nombre) return 'U';
    return nombre
      .trim()
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  if (!usuario) {
    return (
      <div className="perfil-usuario-container">
        <div className="perfil-wrapper">
          <div className="perfil-error">
            <h2>❌ No se pudo cargar el perfil</h2>
            <p>Usuario no encontrado</p>
            <button onClick={onVolver} className="btn-volver">Volver</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="perfil-usuario-container">
      <div className="perfil-wrapper">
        
        {/* ✅ HEADER CON BOTONES */}
        <div className="perfil-header">
          <button className="btn-volver" onClick={onVolver}>
            <svg className="btn-icon" fill="currentColor" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M15 8a.5.5 0 0 1-.5.5H2.707l3.147 3.146a.5.5 0 0 1-.708.708l-4-4a.5.5 0 0 1 0-.708l4-4a.5.5 0 1 1 .708.708L2.707 7.5H14.5A.5.5 0 0 1 15 8z"/>
            </svg>
            Volver
          </button>
          
          <button className="btn-nuevo-reporte" onClick={onNuevoReporte}>
            <svg className="btn-icon" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
            </svg>
            Nuevo reporte
          </button>
        </div>

        {/* ✅ INFORMACIÓN DEL USUARIO - SIN ESTADÍSTICAS */}
        <div className="perfil-info-card">
          <div className="perfil-info">
            <div className="perfil-avatar">
              {usuario.foto ? (
                <img 
                  src={`http://localhost:3000/${usuario.foto}`} 
                  alt="Perfil" 
                  className="perfil-avatar-img"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              <div 
                className="perfil-avatar-default" 
                style={{ display: usuario.foto ? 'none' : 'flex' }}
              >
                {getIniciales(usuario.nombre)}
              </div>
            </div>
            
            <div className="perfil-datos">
              <h1 className="perfil-nombre">{usuario.nombre || 'Usuario'}</h1>
              <p className="perfil-email">{usuario.correo || usuario.email || 'Sin email'}</p>
            </div>
          </div>
        </div>

        {/* ✅ SECCIÓN DE REPORTES - SIN TÍTULO CON EMOJI */}
        <div className="reportes-section">
          <div className="reportes-header">
            <h2 className="reportes-title">
              Mis reportes
            </h2>
          </div>
          
          <div className="reportes-content">
            {loading ? (
              <div className="loading-container">
                <div className="loading-spinner">🔄</div>
                <p className="loading-text">Cargando tus reportes...</p>
              </div>
            ) : (
              <div className="reportes-grid">
                {reportes.length === 0 ? (
                  <div className="no-reportes">
                    <div className="no-reportes-icon">📝</div>
                    <h3 className="no-reportes-title">¡Aún no tienes reportes!</h3>
                    <p className="no-reportes-text">
                      Empieza creando tu primer reporte para ayudar a mejorar tu comunidad.
                    </p>
                  </div>
                ) : (
                  reportes.map(reporte => (
                    <ReporteCard
                      key={reporte.id}
                      reporte={reporte}
                      usuario={usuario}
                      onLoginClick={() => {}}
                      onEliminar={() => handleEliminarReporte(reporte.id)}
                      esPropio={true}
                    />
                  ))
                )}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default PerfilUsuario;