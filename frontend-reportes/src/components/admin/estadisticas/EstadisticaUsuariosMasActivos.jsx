import React from 'react';
import '../../styles/estadisticas/estadisticaUsuariosMasActivos.css';

const EstadisticaUsuariosMasActivos = ({ usuariosMasActivos }) => (
  <div className="estadistica-tarjeta">
    <div className="estadistica-header">
      <h6>👥 Usuarios Más Activos</h6>
      <span className="estadistica-badge">{usuariosMasActivos.length} usuarios</span>
    </div>
    <div className="usuarios-lista">
      {usuariosMasActivos.map((usuario, i) => (
        <div key={i} className="usuario-activo-item">
          <div className="usuario-info">
            <div className="usuario-avatar">
              {usuario.nombre.charAt(0).toUpperCase()}
            </div>
            <div className="usuario-detalles">
              <span className="usuario-nombre">{usuario.nombre}</span>
              <div className="actividad-breakdown">
                <span className="actividad-item">
                  <span className="actividad-numero">{usuario.totalReportes}</span>
                  <span className="actividad-tipo">reportes</span>
                </span>
                <span className="separador">•</span>
                <span className="actividad-item">
                  <span className="actividad-numero">{usuario.totalComentarios}</span>
                  <span className="actividad-tipo">comentarios</span>
                </span>
                <span className="separador">•</span>
                <span className="actividad-item">
                  <span className="actividad-numero">{usuario.totalReacciones}</span>
                  <span className="actividad-tipo">reacciones</span>
                </span>
              </div>
            </div>
          </div>
          <div className="total-actividad">
            {usuario.totalReportes + usuario.totalComentarios + usuario.totalReacciones}
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default EstadisticaUsuariosMasActivos;