import React from 'react';
import '../../styles/estadisticas/estadisticaUsuarioYTipo.css';

const EstadisticaUsuarioYTipo = ({ usuarioYTipo }) => (
  <div className="estadistica-tarjeta">
    <h6>🔀 Usuarios por Tipo de Problema</h6>
    <table className="table table-sm">
      <thead>
        <tr>
          <th>Usuario</th>
          <th>Tipo</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        {usuarioYTipo.map((item, i) => (
          <tr key={i}>
            <td>{item.usuario?.nombre || 'N/A'}</td>
            <td>{item.tipoProblema?.descripcion || 'N/A'}</td>
            <td>{item.total}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default EstadisticaUsuarioYTipo;