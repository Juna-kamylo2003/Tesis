import React from 'react';
import '../../styles/estadisticas/estadisticaTopUsuarios.css';

const EstadisticaTopUsuarios = ({ topUsuarios }) => (
  <div className="estadistica-top-usuarios">
    <div className="estadistica-header">
      <h6>🏆 Top Usuarios</h6>
      <span className="estadistica-badge">Más activos</span>
    </div>
    <div className="estadistica-contenido">
      {topUsuarios.map((usuario, i) => (
        <div key={i} className={`top-usuario-item posicion-${i + 1}`}>
          <div className="posicion-badge">#{i + 1}</div>
          <div className="usuario-info">
            <div className="usuario-avatar">
              {usuario.nombre.charAt(0).toUpperCase()}
            </div>
            <div className="usuario-detalles">
              <span className="usuario-nombre">{usuario.nombre}</span>
              <span className="usuario-actividad">
                {usuario.totalReportes} reportes • {usuario.totalComentarios} comentarios
              </span>
            </div>
          </div>
          <div className="usuario-total">
            {usuario.totalReportes + usuario.totalComentarios}
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default EstadisticaTopUsuarios;