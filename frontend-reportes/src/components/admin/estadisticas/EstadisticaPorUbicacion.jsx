import React from 'react';
import '../../styles/estadisticas/estadisticaPorUbicacion.css';

const colorList = ['#0288d1', '#43a047', '#fbc02d', '#d32f2f', '#7b1fa2', '#ffa726'];

const EstadisticaPorUbicacion = ({ porUbicacion }) => (
  <div className="estadistica-tarjeta estadistica-ubicacion-mejorada">
    <h6>
      <span role="img" aria-label="ubicacion" className="ubicacion-icon">📍</span>
      <span className="ubicacion-titulo">Reportes por Ubicación</span>
    </h6>
    <ul>
      {porUbicacion.map((ubicacion, i) => (
        <li key={i} style={{ borderLeft: `6px solid ${colorList[i % colorList.length]}` }}>
          <span className="ubicacion-nombre">{ubicacion.ubicacion}</span>
          <span className="ubicacion-separador">:</span>
          <b className="ubicacion-total" style={{ color: colorList[i % colorList.length] }}>{ubicacion.total}</b>
        </li>
      ))}
    </ul>
  </div>
);

export default EstadisticaPorUbicacion;