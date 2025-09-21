import React from 'react';
import '../../styles/estadisticas/estadisticaPorTipo.css';

const colorList = ['#1976d2', '#388e3c', '#fbc02d', '#d32f2f', '#7b1fa2', '#0288d1'];

const EstadisticaPorTipo = ({ porTipo }) => (
  <div className="estadistica-tarjeta estadistica-tipo-mejorada">
    <h6>
      <span role="img" aria-label="tipo" className="tipo-icon">🛠️</span>
      <span className="tipo-titulo">Informes por Tipo de Problema</span>
    </h6>
    <ul>
      {porTipo.map((tipo, i) => (
        <li key={i} style={{ borderLeft: `6px solid ${colorList[i % colorList.length]}` }}>
          <span className="tipo-nombre">{tipo.tipoProblema?.descripcion || tipo.tipo_problema_id}</span>
          <span className="tipo-separador">:</span>
          <b className="tipo-total" style={{ color: colorList[i % colorList.length] }}>{tipo.total}</b>
        </li>
      ))}
    </ul>
  </div>
);

export default EstadisticaPorTipo;