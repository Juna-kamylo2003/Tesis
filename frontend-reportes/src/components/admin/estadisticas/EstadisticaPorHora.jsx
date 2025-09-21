import React from 'react';
import '../../styles/estadisticas/estadisticaPorHora.css';

const colorList = ['#fbc02d', '#ffa726', '#ff7043', '#8d6e63', '#1976d2', '#388e3c'];

const EstadisticaPorHora = ({ porHora }) => (
  <div className="estadistica-tarjeta estadistica-hora-mejorada">
    <h6>
      <span role="img" aria-label="hora" className="hora-icon">🕐</span>
      <span className="hora-titulo">Reportes por Hora</span>
    </h6>
    <ul>
      {porHora.map((hora, i) => (
        <li key={i} style={{ borderLeft: `6px solid ${colorList[i % colorList.length]}` }}>
          <span className="hora-label">{hora.hora}:00</span>
          <span className="hora-separador">:</span>
          <b className="hora-total" style={{ color: colorList[i % colorList.length] }}>{hora.total}</b>
        </li>
      ))}
    </ul>
  </div>
);

export default EstadisticaPorHora;