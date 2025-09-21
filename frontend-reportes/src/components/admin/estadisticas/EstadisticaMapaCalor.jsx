import React from 'react';
import '../../styles/estadisticas/estadisticaMapaCalor.css';
// 
const EstadisticaMapaCalor = ({ mapaCalor }) => (
  <div className="estadistica-tarjeta">
    <h6>🗺️ Mapa de Calor</h6>
    <ul>
      {mapaCalor.map((punto, i) => (
        <li key={i}>
          Lat: <b>{punto.latitud}</b>, Lon: <b>{punto.longitud}</b>, Total: <b>{punto.total}</b>
        </li>
      ))}
    </ul>
  </div>
);

export default EstadisticaMapaCalor;