import React from 'react';
import '../../styles/estadisticas/estadisticaPorUsuario.css';

const EstadisticaPorUsuario = ({ porUsuario }) => (
  <div className="estadistica-por-usuario">
    <div className="estadistica-header">
      <h6>👤 Reportes por Usuario</h6>
      <span className="estadistica-badge">{porUsuario.length} usuarios</span>
    </div>
    <div className="estadistica-contenido">
      {porUsuario.map((usuario, i) => (
        <div key={i} className="usuario-item">
          <div className="usuario-info">
            <div className="usuario-avatar">
              {(usuario.usuario?.nombre || usuario.usuario_id).charAt(0).toUpperCase()}
            </div>
            <span className="usuario-nombre">
              {usuario.usuario?.nombre || `Usuario ${usuario.usuario_id}`}
            </span>
          </div>
          <div className="usuario-stats">
            <span className="reportes-count">{usuario.total}</span>
            <span className="reportes-label">reportes</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default EstadisticaPorUsuario;