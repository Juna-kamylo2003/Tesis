import React from 'react';
import '../../styles/estadisticas/estadisticaGeneral.css';

const EstadisticaGeneral = ({ generales, promedioReportes }) => (
  <div className="estadistica-tarjeta estadistica-generales">
    <h6>📈 Resumen General</h6>
    <ul>
      <li>👥 Total de usuarios: <b>{generales?.totalUsuarios}</b></li>
      <li>📋 Total de reportes: <b>{generales?.totalReportes}</b></li>
      <li>💬 Total de comentarios: <b>{generales?.totalComentarios}</b></li>
    </ul>
    {promedioReportes && (
      <ul style={{marginTop: '1rem'}}>
        <li>📊 Promedio reportes/usuario: <b>{promedioReportes.promedioGeneral}</b></li>
        <li>🎯 Usuarios activos: <b>{promedioReportes.usuariosActivos}</b></li>
      </ul>
    )}
  </div>
);

export default EstadisticaGeneral;