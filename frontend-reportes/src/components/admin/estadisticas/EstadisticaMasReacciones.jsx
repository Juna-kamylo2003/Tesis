import React from 'react';
import '../../styles/estadisticas/estadisticaMasReacciones.css';

const EstadisticaMasReacciones = ({ reportesMasReacciones }) => (
  <div className="estadistica-tarjeta">
    <div className="estadistica-header">
      <h6>❤️ Reportes con Más Reacciones</h6>
      <span className="estadistica-badge">{reportesMasReacciones.length} reportes</span>
    </div>
    <div className="tabla-wrapper">
      <table className="tabla-moderna">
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
            <tr key={i} className="tabla-fila">
              <td>
                <div className="id-badge">{item.id}</div>
              </td>
              <td>
                <div className="usuario-celda">
                  <div className="usuario-avatar-mini">
                    {(item.usuario?.nombre || 'N').charAt(0).toUpperCase()}
                  </div>
                  <span>{item.usuario?.nombre || 'N/A'}</span>
                </div>
              </td>
              <td>
                <div className="descripcion-celda">
                  {item.descripcion ? item.descripcion.substring(0, 50) + (item.descripcion.length > 50 ? '...' : '') : 'Sin descripción'}
                </div>
              </td>
              <td>
                <div className="reacciones-celda">
                  <span className="reacciones-numero">{item.totalReacciones}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default EstadisticaMasReacciones;