import React from 'react';
import '../../styles/estadisticas/estadisticaTopUsuarios.css';

const EstadisticaTopUsuarios = ({ topUsuarios }) => (
  <div className="estadistica-tarjeta">
    <h6>🏆 Top Usuarios</h6>
    <ul>
      {topUsuarios.map((usuario, i) => (
        <li key={i}>
          {usuario.nombre}: <b>{usuario.totalReportes}</b> reportes, <b>{usuario.totalComentarios}</b> comentarios
        </li>
      ))}
    </ul>
  </div>
);

export default EstadisticaTopUsuarios;