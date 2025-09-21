import React from 'react';
import '../../styles/estadisticas/estadisticaUsuariosMasActivos.css';

const EstadisticaUsuariosMasActivos = ({ usuariosMasActivos }) => (
  <div className="estadistica-tarjeta">
    <h6>🏆 Usuarios Más Activos</h6>
    <ul>
      {usuariosMasActivos.map((usuario, i) => (
        <li key={i}>
          {usuario.nombre}: <b>{usuario.totalReportes}</b> reportes, <b>{usuario.totalComentarios}</b> comentarios, <b>{usuario.totalReacciones}</b> reacciones
        </li>
      ))}
    </ul>
  </div>
);

export default EstadisticaUsuariosMasActivos;