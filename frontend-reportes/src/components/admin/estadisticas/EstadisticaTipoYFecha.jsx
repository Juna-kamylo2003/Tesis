import React from 'react';
import '../../styles/estadisticas/estadisticaTipoYFecha.css';

const EstadisticaTipoYFecha = ({ tipoYFecha }) => (
  <div className="estadistica-tarjeta estadistica-tipo-fecha-mejorada">
    <h6>
      <span role="img" aria-label="tipo-fecha" className="tipo-fecha-icon">🔀</span>
      <span className="tipo-fecha-titulo">Reportes por Tipo y Fecha</span>
    </h6>
    <div className="tabla-wrapper">
      <table>
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Tipo</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {tipoYFecha.map((item, i) => (
            <tr key={i}>
              <td>{item.fecha}</td>
              <td>{item.tipoProblema?.descripcion || item.tipo_problema_id}</td>
              <td className="tipo-fecha-total">{item.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default EstadisticaTipoYFecha;