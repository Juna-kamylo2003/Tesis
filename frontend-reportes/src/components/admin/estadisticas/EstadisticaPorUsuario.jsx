import React from 'react';
import '../../styles/estadisticas/estadisticaPorUsuario.css';

const EstadisticaPorUsuario = ({ porUsuario }) => (
  <div className="estadistica-tarjeta">
    <h6>👤 Reportes por Usuario</h6>
    <ul>
      {porUsuario.map((usuario, i) => (
        <li key={i}>
          {usuario.usuario?.nombre || usuario.usuario_id}: <b>{usuario.total}</b>
        </li>
      ))}
    </ul>
  </div>
);

export default EstadisticaPorUsuario;