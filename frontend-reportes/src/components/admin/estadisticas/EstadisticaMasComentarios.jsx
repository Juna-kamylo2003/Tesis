import React from 'react';
import '../../styles/estadisticas/estadisticaMasComentarios.css';

const EstadisticaMasComentarios = ({ reportesMasComentarios }) => (
  <div className="estadistica-tarjeta">
    <div className="estadistica-header">
      <h6>💬 Reportes con Más Comentarios</h6>
      <span className="estadistica-badge">{reportesMasComentarios.length} reportes</span>
    </div>
    <div className="tabla-wrapper">
      <table className="tabla-moderna">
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
                <div className="comentarios-celda">
                  <span className="comentarios-numero">{item.totalComentarios}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default EstadisticaMasComentarios;