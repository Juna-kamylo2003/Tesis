import React from 'react';
import '../../styles/estadisticas/estadisticaMasReacciones.css';

const EstadisticaMasReacciones = ({ reportesMasReacciones }) => (
  <div className="estadistica-tarjeta">
    <h6>❤️ Reportes con Más Reacciones</h6>
    <table className="table table-sm">
      <thead>
        <tr>
          <th>ID</th>
          <th>Usuario</th>
          <th>Descripción</th>
          <th>Reacciones</th>
        </tr>
      </thead>
      <tbody>
        {reportesMasReacciones.map((item, i) => (
          <tr key={i}>
            <td>{item.id}</td>
            <td>{item.usuario?.nombre || 'N/A'}</td>
            <td>{item.descripcion ? item.descripcion.substring(0, 50) + '...' : 'Sin descripción'}</td>
            <td><b>{item.totalReacciones}</b></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default EstadisticaMasReacciones;