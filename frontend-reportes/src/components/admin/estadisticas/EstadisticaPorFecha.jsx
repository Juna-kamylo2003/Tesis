import React from 'react';
import '../../styles/estadisticas/estadisticaPorFecha.css';

const colorList = ['#1976d2', '#388e3c', '#fbc02d', '#d32f2f', '#7b1fa2', '#0288d1'];

const EstadisticaPorFecha = ({ porFecha }) => (
  <div className="estadistica-tarjeta estadistica-fecha-mejorada">
    <h6>
      <span role="img" aria-label="fecha" className="fecha-icon">📅</span>
      <span className="fecha-titulo">Informes por fecha</span>
    </h6>
    <ul>
      {porFecha.map((fecha, i) => (
        <li key={i} style={{ borderLeft: `6px solid ${colorList[i % colorList.length]}` }}>
          <span className="fecha-nombre">{fecha.periodo}</span>
          <span className="fecha-separador">:</span>
          <b className="fecha-total" style={{ color: colorList[i % colorList.length] }}>{fecha.total}</b>
        </li>
      ))}
    </ul>
  </div>
);

export default EstadisticaPorFecha;