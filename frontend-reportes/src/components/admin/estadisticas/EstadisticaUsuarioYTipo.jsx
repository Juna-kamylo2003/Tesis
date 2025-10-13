import React from 'react';
import '../../styles/estadisticas/estadisticaUsuarioYTipo.css';

const EstadisticaUsuarioYTipo = ({ usuarioYTipo }) => (
  <div className="estadistica-tarjeta">
    <div className="estadistica-header">
      <h6>🔀 Usuarios por Tipo de Problema</h6>
      <span className="estadistica-badge">{usuarioYTipo.length} registros</span>
    </div>
    <div className="tabla-wrapper">
      <table className="tabla-moderna">
        <thead>
          <tr>
            <th>Usuario</th>
            <th>Tipo de Problema</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {usuarioYTipo.map((item, i) => (
            <tr key={i} className="tabla-fila">
              <td>
                <div className="usuario-celda">
                  <div className="usuario-avatar-mini">
                    {(item.usuario?.nombre || 'N/A').charAt(0).toUpperCase()}
                  </div>
                  <span>{item.usuario?.nombre || 'N/A'}</span>
                </div>
              </td>
              <td>
                <span className="tipo-badge">
                  {item.tipoProblema?.descripcion || 'N/A'}
                </span>
              </td>
              <td>
                <div className="total-celda">
                  <span className="total-numero">{item.total}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default EstadisticaUsuarioYTipo;