import React from 'react';
import '../../styles/estadisticas/estadisticaMasComentarios.css';

const EstadisticaMasComentarios = ({ reportesMasComentarios }) => (
  <div className="estadistica-tarjeta">
    <h6>💬 Reportes con Más Comentarios</h6>
    <table className="table table-sm">
      <thead>
        <tr>
          <th>ID</th>
          <th>Usuario</th>
          <th>Descripción</th>
          <th>Comentarios</th>
        </tr>
      </thead>
      <tbody>
        {reportesMasComentarios.map((item, i) => (
          <tr key={i}>
            <td>{item.id}</td>
            <td>{item.usuario?.nombre || 'N/A'}</td>
            <td>{item.descripcion ? item.descripcion.substring(0, 50) + '...' : 'Sin descripción'}</td>
            <td><b>{item.totalComentarios}</b></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default EstadisticaMasComentarios;