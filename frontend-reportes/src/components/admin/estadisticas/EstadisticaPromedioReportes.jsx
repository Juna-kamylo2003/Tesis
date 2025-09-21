import React from 'react';
import '../../styles/estadisticas/estadisticaPromedioReportes.css';

const EstadisticaPromedioReportes = ({ promedioReportes }) => (
  <div className="estadistica-tarjeta estadistica-promedio-mejorada">
    <h6>
      <span role="img" aria-label="promedio" className="promedio-icon">📊</span>
      <span className="promedio-titulo">Promoción de Reportes</span>
    </h6>
    <ul>
      <li>
        <span className="promedio-label">Promedio general:</span>
        <b className="promedio-total">{Number(promedioReportes?.promedioGeneral).toFixed(2)}</b>
      </li>
      <li>
        <span className="promedio-label">Usuarios activos:</span>
        <b className="promedio-total">{promedioReportes?.usuariosActivos}</b>
      </li>
    </ul>
  </div>
);

export default EstadisticaPromedioReportes;